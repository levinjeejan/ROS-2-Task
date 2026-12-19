const PAGE_WIDTH_PX = 794;
const PAGE_HEIGHT_PX = 1123;
const MAX_BODY_HEIGHT_PX = 945;

export interface ExportPdfOptions {
  sourceElement: HTMLElement;
  filename?: string;
  headerTitle?: string;
  headerMeta?: string;
  footerLabel?: string;
  onProgress?: (label: string) => void;
}

function syncFormStates(source: HTMLElement, clone: HTMLElement): void {
  const srcInputs = source.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
  const dstInputs = clone.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
  srcInputs.forEach((src, index) => {
    const dst = dstInputs[index];
    if (!dst) return;
    dst.checked = src.checked;
    if (src.checked) {
      dst.setAttribute('checked', 'checked');
    } else {
      dst.removeAttribute('checked');
    }
  });
}

function createPageShell(
  pageNum: number,
  totalPages: number,
  headerTitle: string,
  headerMeta: string,
  footerLabel: string
): {
  pageEl: HTMLDivElement;
  bodyEl: HTMLDivElement;
  footPageLabel: HTMLSpanElement;
  footCountLabel: HTMLSpanElement;
} {
  const pageEl = document.createElement('div');
  pageEl.className = 'pdf-export-page';

  const headEl = document.createElement('div');
  headEl.className = 'pdf-export-head';
  const strongEl = document.createElement('strong');
  strongEl.textContent = headerTitle;
  const metaEl = document.createElement('span');
  metaEl.textContent = headerMeta;
  headEl.appendChild(strongEl);
  headEl.appendChild(metaEl);

  const bodyEl = document.createElement('div');
  bodyEl.className = 'pdf-export-body';

  const footEl = document.createElement('div');
  footEl.className = 'pdf-export-foot';

  const footPageLabel = document.createElement('span');
  footPageLabel.textContent = `${footerLabel} · page ${pageNum}`;

  const footCountLabel = document.createElement('span');
  footCountLabel.className = 'page-num';
  footCountLabel.textContent = totalPages > 0 ? `Page ${pageNum} of ${totalPages}` : '';

  footEl.appendChild(footPageLabel);
  footEl.appendChild(footCountLabel);

  pageEl.appendChild(headEl);
  pageEl.appendChild(bodyEl);
  pageEl.appendChild(footEl);

  return { pageEl, bodyEl, footPageLabel, footCountLabel };
}

function createContinuationCard(originalCard: HTMLElement, isFirstSlice: boolean): HTMLElement {
  const tag = originalCard.tagName.toLowerCase() === 'header' ? 'header' : 'section';
  const card = document.createElement(tag);
  card.className = originalCard.className;
  if (isFirstSlice) {
    originalCard.querySelectorAll(':scope > .screw').forEach((screw) => {
      card.appendChild(screw.cloneNode(true));
    });
  }
  return card;
}

function splitOversizedCodeShell(codeShell: HTMLElement, maxLinesPerChunk = 48): HTMLElement[] {
  const codeEl = codeShell.querySelector('pre code');
  if (!codeEl) return [codeShell];

  const htmlLines = codeEl.innerHTML.split('\n');
  if (htmlLines.length <= maxLinesPerChunk) return [codeShell];

  const langText = codeShell.querySelector('.code-lang')?.textContent ?? 'code';
  const chunks: HTMLElement[] = [];
  const totalParts = Math.ceil(htmlLines.length / maxLinesPerChunk);

  for (let i = 0; i < totalParts; i++) {
    const slice = htmlLines.slice(i * maxLinesPerChunk, (i + 1) * maxLinesPerChunk).join('\n');
    const clonedShell = codeShell.cloneNode(true) as HTMLElement;
    const clonedCode = clonedShell.querySelector('pre code');
    const clonedLang = clonedShell.querySelector('.code-lang');
    if (clonedCode) clonedCode.innerHTML = slice;
    if (clonedLang) clonedLang.textContent = `${langText} (${i + 1}/${totalParts})`;
    chunks.push(clonedShell);
  }
  return chunks;
}

function buildCardAtomicUnits(card: HTMLElement, scratchBody: HTMLDivElement): HTMLElement[][] {
  const rawChildren = Array.from(card.children).filter(
    (el): el is HTMLElement => !el.classList.contains('screw')
  );

  // Split any tall code-shell first so headings/intros can share a page with the first chunk
  const expandedChildren: HTMLElement[] = [];
  for (const child of rawChildren) {
    if (child.classList.contains('code-shell')) {
      const testCard = createContinuationCard(card, false);
      const testClone = child.cloneNode(true) as HTMLElement;
      testCard.appendChild(testClone);
      scratchBody.innerHTML = '';
      scratchBody.appendChild(testCard);
      if (testCard.getBoundingClientRect().height > 560) {
        expandedChildren.push(...splitOversizedCodeShell(child, 34));
        continue;
      }
    }
    expandedChildren.push(child);
  }

  // Group section headers, subheadings, and badge-labels with the following block so headings aren't orphaned
  const units: HTMLElement[][] = [];
  for (let i = 0; i < expandedChildren.length; i++) {
    const curr = expandedChildren[i];
    if (
      (curr.classList.contains('section-head') ||
        curr.classList.contains('badge-label') ||
        curr.tagName === 'H3' ||
        curr.tagName === 'H4') &&
      i + 1 < expandedChildren.length
    ) {
      const next = expandedChildren[i + 1];
      units.push([curr, next]);
      i += 1;
    } else {
      units.push([curr]);
    }
  }
  return units;
}

function fixSvgPixelDimensions(root: HTMLElement): void {
  const svgs = root.querySelectorAll<SVGSVGElement>('svg');
  svgs.forEach((svg) => {
    const rect = svg.getBoundingClientRect();
    let width = rect.width;
    let height = rect.height;

    const viewBoxAttr = svg.getAttribute('viewBox');
    if ((width <= 0 || height <= 0) && viewBoxAttr) {
      const parts = viewBoxAttr.trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
        width = width > 0 ? width : parts[2];
        height = height > 0 ? height : (width * parts[3]) / parts[2];
      }
    }

    if (width > 0 && height > 0) {
      svg.setAttribute('width', String(Math.round(width)));
      svg.setAttribute('height', String(Math.round(height)));
    }
  });
}

function measureBodyContentHeight(bodyEl: HTMLElement): number {
  const last = bodyEl.lastElementChild;
  if (!last) return 0;
  const bodyTop = bodyEl.getBoundingClientRect().top;
  const lastBottom = last.getBoundingClientRect().bottom;
  return Math.max(0, lastBottom - bodyTop);
}

export async function exportTaskSheetToPdf({
  sourceElement,
  filename = 'E_Path_Finder_Python_Project.pdf',
  headerTitle = 'E PATH FINDER – PYTHON PROJECT',
  headerMeta = 'PYTHON 3.10+ · PYGAME · ALGORITHMS',
  footerLabel = 'E Path Finder',
  onProgress,
}: ExportPdfOptions): Promise<void> {
  onProgress?.('Preparing layout...');
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '-12000px';
  host.style.top = '0';
  host.style.width = `${PAGE_WIDTH_PX}px`;
  host.style.zIndex = '-1';
  host.style.pointerEvents = 'none';
  document.body.appendChild(host);

  try {
    const sheet = sourceElement.querySelector<HTMLElement>('.sheet-doc') ?? sourceElement;
    const cardSources = Array.from(sheet.children).filter((el): el is HTMLElement =>
      el.classList.contains('card')
    );

    const scratch = createPageShell(1, 1, headerTitle, headerMeta, footerLabel);
    host.appendChild(scratch.pageEl);

    const pages: ReturnType<typeof createPageShell>[] = [];
    const startNewPage = () => {
      const next = createPageShell(pages.length + 1, 0, headerTitle, headerMeta, footerLabel);
      host.appendChild(next.pageEl);
      pages.push(next);
      return next;
    };

    let currentPage = startNewPage();

    for (const srcCard of cardSources) {
      const wholeClone = srcCard.cloneNode(true) as HTMLElement;
      syncFormStates(srcCard, wholeClone);

      // Measure whole card height in scratch PDF page
      scratch.bodyEl.innerHTML = '';
      scratch.bodyEl.appendChild(wholeClone);
      const wholeHeight = wholeClone.getBoundingClientRect().height;

      if (wholeHeight <= MAX_BODY_HEIGHT_PX) {
        currentPage.bodyEl.appendChild(wholeClone);
        if (
          measureBodyContentHeight(currentPage.bodyEl) > MAX_BODY_HEIGHT_PX &&
          currentPage.bodyEl.children.length > 1
        ) {
          currentPage.bodyEl.removeChild(wholeClone);
          currentPage = startNewPage();
          currentPage.bodyEl.appendChild(wholeClone);
        }
      } else {
        // Split tall card cleanly across pages along atomic child groups
        const units = buildCardAtomicUnits(wholeClone, scratch.bodyEl);
        let isFirstSlice = true;
        let activeSlice = createContinuationCard(srcCard, isFirstSlice);
        let sliceUnitCount = 0;
        let sliceStartsWithHeadOnly = false;
        currentPage.bodyEl.appendChild(activeSlice);

        for (const unit of units) {
          const clonedNodes = unit.map((el) => el.cloneNode(true) as HTMLElement);
          clonedNodes.forEach((n) => activeSlice.appendChild(n));

          if (measureBodyContentHeight(currentPage.bodyEl) > MAX_BODY_HEIGHT_PX) {
            // Remove just-added nodes from activeSlice
            clonedNodes.forEach((n) => activeSlice.removeChild(n));

            // If activeSlice only holds an intro header/badge unit and shares the page with earlier cards,
            // carry that intro slice onto the next page together with this overflowing unit.
            if (
              sliceUnitCount === 1 &&
              sliceStartsWithHeadOnly &&
              currentPage.bodyEl.children.length > 1
            ) {
              currentPage.bodyEl.removeChild(activeSlice);
              currentPage = startNewPage();
              currentPage.bodyEl.appendChild(activeSlice);
              clonedNodes.forEach((n) => activeSlice.appendChild(n));
              sliceUnitCount += 1;
              sliceStartsWithHeadOnly = false;
              isFirstSlice = false;
              continue;
            }

            // If activeSlice has no content children yet, remove empty shell from currentPage
            const hasContent = Array.from(activeSlice.children).some(
              (el) => !el.classList.contains('screw')
            );
            if (!hasContent) {
              currentPage.bodyEl.removeChild(activeSlice);
            }

            currentPage = startNewPage();
            isFirstSlice = !hasContent && isFirstSlice;
            activeSlice = createContinuationCard(srcCard, isFirstSlice);
            currentPage.bodyEl.appendChild(activeSlice);
            clonedNodes.forEach((n) => activeSlice.appendChild(n));
            sliceUnitCount = 1;
            sliceStartsWithHeadOnly =
              unit[0]?.classList.contains('section-head') ||
              unit[0]?.classList.contains('badge-label') ||
              false;
          } else {
            sliceUnitCount += 1;
            sliceStartsWithHeadOnly =
              sliceUnitCount === 1 &&
              (unit[0]?.classList.contains('section-head') ||
                unit[0]?.classList.contains('badge-label') ||
                false);
          }
          isFirstSlice = false;
        }
      }
    }

    host.removeChild(scratch.pageEl);

    const totalPages = pages.length;
    pages.forEach((p, idx) => {
      p.footPageLabel.textContent = `${footerLabel} · page ${idx + 1}`;
      p.footCountLabel.textContent = `Page ${idx + 1} of ${totalPages}`;
      fixSvgPixelDimensions(p.pageEl);
    });

    onProgress?.('Preparing PDF engine...');
    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import('html2canvas-pro'),
      import('jspdf'),
    ]);

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    for (let i = 0; i < totalPages; i++) {
      onProgress?.(`Exporting ${i + 1}/${totalPages}...`);
      const canvas = await html2canvas(pages[i].pageEl, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#EAEBEC',
        width: PAGE_WIDTH_PX,
        height: PAGE_HEIGHT_PX,
        windowWidth: PAGE_WIDTH_PX,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      if (i > 0) {
        pdf.addPage('a4', 'portrait');
      }
      pdf.setFillColor(234, 235, 236);
      pdf.rect(0, 0, pdfWidth, pdfHeight, 'F');
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
    }

    onProgress?.('Saving PDF...');
    pdf.save(filename);
  } finally {
    document.body.removeChild(host);
  }
}
