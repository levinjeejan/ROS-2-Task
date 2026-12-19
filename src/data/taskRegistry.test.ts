import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_TASK_ID,
  TASKS_REGISTRY,
  TASK_TOPIC_GROUPS,
  getTaskById,
  groupTasksByTopic,
} from './taskRegistry';

describe('TASK_TOPIC_GROUPS & groupTasksByTopic', () => {
  it('defines the 3 ROS Class topic groups in curriculum order', () => {
    assert.deepEqual(
      TASK_TOPIC_GROUPS.map((g) => g.id),
      ['paper-1-python', 'paper-2-ros2', 'advanced-isaac-series']
    );
    for (const g of TASK_TOPIC_GROUPS) {
      assert.ok(g.tabLabel.length > 0 && g.tabLabel.length <= 10);
      assert.ok(g.title.length > 0);
      assert.ok(g.subtitle.length > 0);
      assert.ok(g.moduleRef.length > 0);
    }
  });

  it('groups all 9 tasks into non-empty buckets sorted ascending by orderNumber', () => {
    const buckets = groupTasksByTopic(TASKS_REGISTRY, 'all');
    assert.equal(buckets.length, 3);

    const byId = new Map(buckets.map((b) => [b.group.id, b.tasks]));
    assert.deepEqual(
      byId.get('paper-1-python')?.map((t) => t.orderNumber),
      ['03', '04']
    );
    assert.deepEqual(
      byId.get('paper-2-ros2')?.map((t) => t.orderNumber),
      ['01', '02', '09']
    );
    assert.deepEqual(
      byId.get('advanced-isaac-series')?.map((t) => t.orderNumber),
      ['05', '06', '07', '08']
    );

    const flattenedIds = buckets.flatMap((b) => b.tasks.map((t) => t.id));
    assert.equal(flattenedIds.length, TASKS_REGISTRY.length);
    assert.equal(new Set(flattenedIds).size, TASKS_REGISTRY.length);
    for (const task of TASKS_REGISTRY) {
      assert.ok(task.courseModuleRef.trim().length > 0, `${task.id} missing courseModuleRef`);
    }
  });

  it('filters to a single topic bucket when a specific topicId is supplied', () => {
    for (const g of TASK_TOPIC_GROUPS) {
      const buckets = groupTasksByTopic(TASKS_REGISTRY, g.id);
      assert.equal(buckets.length, 1);
      assert.equal(buckets[0].group.id, g.id);
      assert.ok(buckets[0].tasks.length > 0);
      assert.ok(buckets[0].tasks.every((t) => t.topicId === g.id));
    }
  });

  it('omits empty buckets when passed a partial task list', () => {
    const single = [getTaskById('drone-qr-code')];
    const allBuckets = groupTasksByTopic(single, 'all');
    assert.equal(allBuckets.length, 1);
    assert.equal(allBuckets[0].group.id, 'paper-2-ros2');

    const emptyBuckets = groupTasksByTopic(single, 'paper-1-python');
    assert.equal(emptyBuckets.length, 0);
  });

  it('keeps DEFAULT_TASK_ID pointing to the beginner Obstacle Avoidance task', () => {
    assert.equal(DEFAULT_TASK_ID, 'obstacle-avoidance');
    assert.equal(getTaskById(DEFAULT_TASK_ID).id, 'obstacle-avoidance');
  });
});
