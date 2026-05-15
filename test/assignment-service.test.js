import test from 'node:test';
import assert from 'node:assert/strict';
import { carryExistingTasksToSection, selectedSectionIds } from '../src/services/assignment-service.js';

test('selectedSectionIds accepts a single value', async () => {
  assert.deepEqual(await selectedSectionIds('3'), [3]);
});

test('selectedSectionIds deduplicates and removes invalid values', async () => {
  assert.deepEqual(await selectedSectionIds(['2', 'bad', '2', '-1', '5']), [2, 5]);
});

test('selectedSectionIds returns an empty array for missing input', async () => {
  assert.deepEqual(await selectedSectionIds(undefined), []);
});

test('carryExistingTasksToSection scopes old tasks and assigns current section users', async () => {
  const calls = [];
  const db = {
    async execute(sql, params) {
      calls.push({ sql, params });
      return [[]];
    }
  };

  await carryExistingTasksToSection(db, 9);

  assert.equal(calls.length, 2);
  assert.match(calls[0].sql, /INSERT IGNORE INTO requirement_section_scopes/);
  assert.match(calls[0].sql, /JOIN requirement_section_scopes existing_scope/);
  assert.deepEqual(calls[0].params, [9]);
  assert.match(calls[1].sql, /INSERT IGNORE INTO requirement_assignments/);
  assert.deepEqual(calls[1].params, [9, 9]);
});
