import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { TaskId } from '../data/taskTypes';
import { resolveInitialAppState } from './appState';

const VALID_IDS: readonly TaskId[] = [
  'space-inspector-gazebo',
  'humanoid-never-fall',
  'industrial-arm-wear-watcher',
  'drone-gust-rider',
  'mobile-rover-isaac',
  'space-inspector',
  'e-path-finder',
  'obstacle-avoidance',
  'drone-qr-code',
];

const DEFAULT_ID: TaskId = 'obstacle-avoidance';

describe('resolveInitialAppState', () => {
  it('opens the beginner obstacle-avoidance task for a brand-new user', () => {
    const state = resolveInitialAppState({
      search: '',
      hash: '',
      savedRaw: null,
      validTaskIds: VALID_IDS,
      defaultTaskId: DEFAULT_ID,
    });
    assert.equal(state.viewMode, 'sheets');
    assert.equal(state.activeTaskId, 'obstacle-avoidance');
    assert.equal(state.activeSectionId, null);
    assert.equal(state.scrollY, 0);
    assert.equal(state.sidebarOpen, true);
  });

  it('restores saved task, section, scroll position, and sidebar state on reload', () => {
    const saved = JSON.stringify({
      viewMode: 'sheets',
      activeTaskId: 'space-inspector-gazebo',
      activeSectionId: 'part-4',
      scrollY: 1420.6,
      sidebarOpen: false,
    });
    const state = resolveInitialAppState({
      search: '',
      hash: '',
      savedRaw: saved,
      validTaskIds: VALID_IDS,
      defaultTaskId: DEFAULT_ID,
    });
    assert.equal(state.viewMode, 'sheets');
    assert.equal(state.activeTaskId, 'space-inspector-gazebo');
    assert.equal(state.activeSectionId, 'part-4');
    assert.equal(state.scrollY, 1421);
    assert.equal(state.sidebarOpen, false);
  });

  it('restores dashboard viewMode on reload', () => {
    const saved = JSON.stringify({
      viewMode: 'dashboard',
      activeTaskId: 'space-inspector-gazebo',
      activeSectionId: null,
      scrollY: 0,
      sidebarOpen: true,
    });
    const state = resolveInitialAppState({
      search: '',
      hash: '',
      savedRaw: saved,
      validTaskIds: VALID_IDS,
      defaultTaskId: DEFAULT_ID,
    });
    assert.equal(state.viewMode, 'dashboard');
    assert.equal(state.activeTaskId, 'space-inspector-gazebo');
  });

  it('lets explicit URL ?task= and #hash override saved localStorage', () => {
    const saved = JSON.stringify({
      viewMode: 'dashboard',
      activeTaskId: 'space-inspector-gazebo',
      activeSectionId: 'part-6',
      scrollY: 980,
      sidebarOpen: true,
    });
    const state = resolveInitialAppState({
      search: '?task=drone-gust-rider',
      hash: '#part-2',
      savedRaw: saved,
      validTaskIds: VALID_IDS,
      defaultTaskId: DEFAULT_ID,
    });
    assert.equal(state.viewMode, 'sheets');
    assert.equal(state.activeTaskId, 'drone-gust-rider');
    assert.equal(state.activeSectionId, 'part-2');
    assert.equal(state.scrollY, 0);
  });

  it('lets explicit URL ?view=dashboard override saved sheets mode', () => {
    const saved = JSON.stringify({
      viewMode: 'sheets',
      activeTaskId: 'obstacle-avoidance',
      activeSectionId: 'part-1',
      scrollY: 500,
      sidebarOpen: true,
    });
    const state = resolveInitialAppState({
      search: '?view=dashboard',
      hash: '',
      savedRaw: saved,
      validTaskIds: VALID_IDS,
      defaultTaskId: DEFAULT_ID,
    });
    assert.equal(state.viewMode, 'dashboard');
    assert.equal(state.activeTaskId, 'obstacle-avoidance');
  });

  it('falls back safely on corrupted JSON, unknown task IDs, or negative scroll', () => {
    const corrupted = resolveInitialAppState({
      search: '?task=not-a-real-task',
      hash: '',
      savedRaw: '{invalid json',
      validTaskIds: VALID_IDS,
      defaultTaskId: DEFAULT_ID,
    });
    assert.equal(corrupted.activeTaskId, 'obstacle-avoidance');
    assert.equal(corrupted.viewMode, 'sheets');
    assert.equal(corrupted.scrollY, 0);

    const invalidSaved = resolveInitialAppState({
      search: '',
      hash: '',
      savedRaw: JSON.stringify({
        viewMode: 'unknown',
        activeTaskId: 'ghost-task',
        scrollY: -250,
        sidebarOpen: 'yes',
      }),
      validTaskIds: VALID_IDS,
      defaultTaskId: DEFAULT_ID,
    });
    assert.equal(invalidSaved.viewMode, 'sheets');
    assert.equal(invalidSaved.activeTaskId, 'obstacle-avoidance');
    assert.equal(invalidSaved.scrollY, 0);
    assert.equal(invalidSaved.sidebarOpen, true);
  });
});
