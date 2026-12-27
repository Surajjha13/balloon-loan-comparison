import test from 'node:test';
import assert from 'node:assert/strict';
import { run, payment, balance } from '../lib/loan-comparison.js';

test('known loans', () => {
  assert.equal(payment(300000, 0.065, 360).toFixed(2), '1896.20');
  assert.equal(balance(300000, 0.065, 360, 60).toFixed(2), '280832.93');
  assert.equal(payment(250000, 0.07, 300).toFixed(2), '1766.95');
  assert.equal(balance(250000, 0.07, 300, 84).toFixed(2), '216669.93');
  assert.equal(payment(1200, 0, 12), 100);
  assert.ok(Math.abs(balance(300000, 0.065, 360, 360)) < 0.01);
});
test('lists', () => {
  const { rows } = run('Bank A, $300,000, 6.5%, 30y, 5y\n300000,6.5,360m,60m\nBad, 300000, 6%, 5y, 30y\nhello');
  assert.deepEqual(rows[0].cells.slice(3, 5), ['1,896.20', '280,832.93']);
  assert.deepEqual(rows[1].cells.slice(3, 5), ['1,896.20', '280,832.93']);
  assert.ok(rows[2].error && rows[3].error);
});
