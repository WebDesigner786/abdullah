/** Tests for the free recovery sheet: ages, amounts, pasted rows, CSV safety and the Excel file. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  addDays, ageInDays, bucketOf, exampleRows, groupBySalesman, localToday, parseAmount, parseDate, parsePaste, readSaved, sortForRecovery, toCsv, totalsByBucket,
} from '../src/lib/recoverySheet.ts';

const T = '2027-01-10';
const row = (shop, amount, daysAgo, salesman = '') => ({ shop, salesman, amount, billDate: daysAgo === null ? '' : addDays(T, -daysAgo) });

test('age buckets change exactly at 7, 15 and 30 days', () => {
  assert.deepEqual([0, 7, 8, 15, 16, 30, 31].map(bucketOf), ['0-7', '0-7', '8-15', '8-15', '16-30', '16-30', '30+']);
  assert.equal(bucketOf(null), 'no date');
  assert.equal(ageInDays('2026-12-31', T), 10);
  assert.equal(ageInDays('2027-01-20', T), 0);
  assert.equal(ageInDays('2027-02-30', T), null);
});

test('today is the local calendar date, also just after midnight', () => {
  assert.equal(localToday(new Date(2027, 0, 1, 0, 5)), '2027-01-01');
});

test('amounts: common ways of writing rupees, and nothing guessed', () => {
  assert.deepEqual(['12,500', 'Rs 12,500/-', 'PKR 900', '1,20,000', '99.6'].map(parseAmount), [12500, 12500, 900, 120000, 100]);
  assert.deepEqual(['', '0', '-500', 'abc', '12 days', '1e5', '1.2.3', '9999999999', '12.500', '1,5', '1,2,3'].map(parseAmount), Array(11).fill(null));
});

test('dates are day first', () => {
  assert.deepEqual(['5/1/2027', '05-01-27', '2027-01-05', '31/2/2027', 'kal'].map(parseDate), ['2027-01-05', '2027-01-05', '2027-01-05', '', '']);
});

test('dates with a month name, as our Excel file shows them', () => {
  assert.deepEqual(['01-Jan-2027', '5-Jan-27', '5 January 2027', '31-Feb-2027', '5-Foo-2027'].map(parseDate), ['2027-01-01', '2027-01-05', '2027-01-05', '', '']);
});

test('rows copied from our own Excel file use its balance column', () => {
  const r = parsePaste('Shop / Dukan\tArea / Route\tSalesman\tBill date\tBill amount\tReceived\tBaqaya\tDays\tAge\nAli Store\tRoute 1\tAhmed\t01-Jan-2027\t20,000\t1,500\t18,500\t9\t8-15 days\nPaid\tRoute 1\tAhmed\t01-Jan-2027\t500\t500\t0\t\tClear');
  assert.deepEqual(r.rows, [{ shop: 'Ali Store', salesman: 'Ahmed', amount: 18500, billDate: '2027-01-01' }]);
  assert.equal(r.skipped, 1);
});

test('a wide line from another file is skipped, not guessed', () => {
  const r = parsePaste('X1\tAli Store\tAhmed\t01-Jan-2027\t20,000\tcash\t12\tok\nBeta\tR\tBilal\t01-Jan-2027\t700\t\t700');
  assert.deepEqual(r.rows, [{ shop: 'Beta', salesman: 'Bilal', amount: 700, billDate: '2027-01-01' }]);
  assert.equal(r.skipped, 1);
});

test('pasted rows: heading ignored, bad lines counted, unreadable dates reported', () => {
  const r = parsePaste('Shop\tSalesman\tAmount\tDate\r\nAli Store\tAhmed\t1,500\t1/1/2027\nNo amount\tAhmed\t\t\n\nBeta\t\t200\tsoon\n');
  assert.deepEqual(r.rows, [
    { shop: 'Ali Store', salesman: 'Ahmed', amount: 1500, billDate: '2027-01-01' },
    { shop: 'Beta', salesman: '', amount: 200, billDate: '' },
  ]);
  assert.equal(r.skipped, 1);
  assert.equal(r.badDates, 1);
  assert.equal(parsePaste('Ali Store\tAhmed\toops\t').skipped, 1);
});

test('oldest first, then largest; undated last; totals and groups add up', () => {
  const rows = [row('new', 10, 1, 'ali'), row('undated', 999, null, 'Zed'), row('old small', 5, 40, 'Ali'), row('old big', 50, 40, 'Zed')];
  assert.deepEqual(sortForRecovery(rows, T).map((r) => r.shop), ['old big', 'old small', 'new', 'undated']);
  assert.deepEqual(totalsByBucket(rows, T), { '0-7': 10, '8-15': 0, '16-30': 0, '30+': 55, 'no date': 999 });
  assert.deepEqual(groupBySalesman(rows, T).map((g) => [g.name.toLowerCase(), g.total]), [['ali', 15], ['zed', 1049]]);
});

test('CSV quotes text and disarms formulas', () => {
  const csv = toCsv([{ shop: '=HYPERLINK("x")', salesman: 'A, B', amount: 5, billDate: '' }, { shop: ' +1', salesman: '@x', amount: 6, billDate: T }], T);
  assert.ok(csv.startsWith('\uFEFFShop,'));
  assert.ok(csv.includes(`"'=HYPERLINK(""x"")","A, B",5,,,no date`));
  assert.ok(csv.includes(`' +1,'@x,6,2027-01-10,0,0-7 days`));
});

test('saved rows: damaged data never breaks the page', () => {
  for (const bad of [null, '', '{', '{}', '[null,1,{"shop":1}]', '[{"shop":"a","salesman":"","amount":-1,"billDate":""}]']) assert.deepEqual(readSaved(bad), []);
  assert.deepEqual(readSaved('[{"shop":"a","salesman":"","amount":1,"billDate":"x"}]'), [{ shop: 'a', salesman: '', amount: 1, billDate: '' }]);
  assert.equal(readSaved(JSON.stringify(exampleRows(T))).length, 4);
});

test('the Excel file is a real workbook', () => {
  const file = fs.readFileSync(new URL('../public/recovery-sheet-distributor.xlsx', import.meta.url));
  assert.equal(file.subarray(0, 2).toString(), 'PK');
});
