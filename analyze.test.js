import test from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from './analyze.js';

test('reports text and user-observed signals', () => {
  assert.deepEqual(analyze('Act now. Billed monthly.', {preselected:true}).map(x=>x.name),
    ['Urgency','Recurring charge language','Preselected extra']);
});
test('accepts neutral text and rejects invalid inputs', () => {
  assert.deepEqual(analyze('Delivery on Friday'), []);
  assert.throws(()=>analyze(null), TypeError);
  assert.throws(()=>analyze('a'.repeat(10001)), TypeError);
});
