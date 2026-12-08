import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const text = await readFile(new URL('../workloads/cpu-interval.json', import.meta.url), 'utf8');
const sample = JSON.parse(text);

test("任务、配额及锁所有者记录的输入引用和基本边界", () => {
  assert.ok(sample.tasks.every(task => sample.groups.some(group => group.id === task.group)));
  assert.ok(sample.resources.every(resource => sample.tasks.some(task => task.id === resource.owner)));
  assert.ok(sample.tasks.filter(task => task.waits).every(task => sample.resources.some(resource => resource.id === task.waits.resource)));
});
