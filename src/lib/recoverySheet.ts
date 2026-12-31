/**
 * Logic for the free recovery sheet (/recovery-sheet). Pure functions: nothing
 * here touches the network, and dates are calendar days (YYYY-MM-DD), so the
 * age of a bill never depends on the time of day.
 */
export interface SheetRow {
  shop: string;
  salesman: string;
  amount: number;
  /** YYYY-MM-DD, or '' when unknown. */
  billDate: string;
}

export type Bucket = '0-7' | '8-15' | '16-30' | '30+' | 'no date';
export const BUCKETS: Bucket[] = ['0-7', '8-15', '16-30', '30+', 'no date'];
export const MAX_ROWS = 500;

const DAY = 86_400_000;
const toUtc = (iso: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = Date.UTC(y, mo - 1, d);
  const back = new Date(t);
  return back.getUTCMonth() === mo - 1 && back.getUTCDate() === d ? t : null;
};

/** The visitor's own calendar date. */
export const localToday = (now = new Date()) =>
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

export const addDays = (iso: string, days: number) => new Date((toUtc(iso) ?? 0) + days * DAY).toISOString().slice(0, 10);

/** Days since the bill; null for a missing date, 0 for a future one. */
export const ageInDays = (billDate: string, today: string): number | null => {
  const from = toUtc(billDate);
  const to = toUtc(today);
  return from === null || to === null ? null : Math.max(0, Math.round((to - from) / DAY));
};

export const bucketOf = (age: number | null): Bucket =>
  age === null ? 'no date' : age <= 7 ? '0-7' : age <= 15 ? '8-15' : age <= 30 ? '16-30' : '30+';

/**
 * "Rs 12,500/-" and "1,20,000" are read. Null when it is not one clear positive
 * amount: "12.500" or "1,5" could mean two things, so they are refused.
 */
export const parseAmount = (text: string): number | null => {
  const clean = text.replace(/^\s*(?:rs\.?|pkr)\s*/i, '').replace(/\/-\s*$/, '').replace(/\s/g, '');
  if (!/^(\d+|\d{1,3}(,\d{2,3})*,\d{3})(\.\d{1,2})?$/.test(clean)) return null;
  const n = Math.round(Number(clean.replace(/,/g, '')));
  return n > 0 && n <= 1_000_000_000 ? n : null;
};

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Accepts 2027-01-05, 5/1/2027, 05-01-27 (day first, as written in Pakistan) and 05-Jan-2027. '' when unreadable. */
export const parseDate = (text: string): string => {
  const t = text.trim();
  if (toUtc(t) !== null) return t;
  const named = t.replace(/^(\d{1,2})[\s/.-]([a-z]{3})[a-z]*[\s/.-](\d{4}|\d{2})$/i, (all, d, name, y) => {
    const month = MONTHS.indexOf(name.toLowerCase()) + 1;
    return month ? `${d}/${month}/${y}` : all;
  });
  const m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})$/.exec(named);
  if (!m) return '';
  const iso = `${m[3].length === 2 ? `20${m[3]}` : m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  return toUtc(iso) === null ? '' : iso;
};

/** True when bill - received = balance, so the line really comes from our Excel file. */
const isOwnExcelRow = (cells: string[]) => {
  const bill = parseAmount(cells[4]);
  const received = /^0?$/.test(cells[5]) ? 0 : parseAmount(cells[5]);
  return bill !== null && received !== null && parseAmount(cells[6]) === bill - received;
};

/**
 * Rows copied from Excel (tab separated): shop, salesman, amount, bill date, or
 * the first columns of our own Excel file (shop, area, salesman, bill date, bill,
 * received, balance).
 * A line without a shop or a clear amount is counted as skipped, never guessed.
 */
export const parsePaste = (text: string): { rows: SheetRow[]; skipped: number; badDates: number } => {
  const rows: SheetRow[] = [];
  let skipped = 0;
  let badDates = 0;
  text
    .split(/\r?\n/)
    .filter((line) => line.trim() !== '')
    .forEach((line, index) => {
      const cells = line.split('\t').map((cell) => cell.trim());
      const [shop = '', salesman = '', amountText = '', dateText = ''] = cells.length >= 7 ? [cells[0], cells[2], cells[6], cells[3]] : cells;
      const amount = parseAmount(amountText);
      if (index === 0 && amount === null && /amount|raqam|baqaya|balance/i.test(amountText)) return; // heading line
      // A wide line from some other file: its columns are unknown, so it is not read.
      if (!shop || amount === null || (cells.length >= 7 && !isOwnExcelRow(cells))) {
        skipped += 1;
        return;
      }
      const billDate = parseDate(dateText);
      if (dateText && !billDate) badDates += 1;
      rows.push({ shop: shop.slice(0, 80), salesman: salesman.slice(0, 40), amount, billDate });
    });
  return { rows, skipped, badDates };
};

/** Oldest first, then largest: the order to visit. Rows without a date come last. */
export const sortForRecovery = (rows: SheetRow[], today: string) =>
  [...rows].sort((a, b) => (ageInDays(b.billDate, today) ?? -1) - (ageInDays(a.billDate, today) ?? -1) || b.amount - a.amount);

export const totalsByBucket = (rows: SheetRow[], today: string): Record<Bucket, number> => {
  const totals: Record<Bucket, number> = { '0-7': 0, '8-15': 0, '16-30': 0, '30+': 0, 'no date': 0 };
  for (const row of rows) totals[bucketOf(ageInDays(row.billDate, today))] += row.amount;
  return totals;
};

export const NO_SALESMAN = 'No salesman';
/** One list per salesman, names compared without case, in alphabetical order. */
export const groupBySalesman = (rows: SheetRow[], today: string) => {
  const groups = new Map<string, { name: string; rows: SheetRow[] }>();
  for (const row of sortForRecovery(rows, today)) {
    const name = row.salesman.trim() || NO_SALESMAN;
    const key = name.toLowerCase();
    const group = groups.get(key) ?? { name, rows: [] };
    group.rows.push(row);
    groups.set(key, group);
  }
  return [...groups.values()]
    .map((g) => ({ ...g, total: g.rows.reduce((sum, r) => sum + r.amount, 0) }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

/** Quotes a CSV cell; text that Excel could run as a formula gets a leading apostrophe. */
const csvCell = (value: string | number) => {
  const text = typeof value === 'number' ? String(value) : /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export const toCsv = (rows: SheetRow[], today: string) =>
  '\uFEFF' +
  [
    ['Shop', 'Salesman', 'Baqaya (PKR)', 'Bill date', 'Days', 'Age'],
    ...sortForRecovery(rows, today).map((r) => {
      const age = ageInDays(r.billDate, today);
      // The space keeps Excel from reading "8-15" as 8 August or 15 August.
      return [r.shop, r.salesman, r.amount, r.billDate, age ?? '', age === null ? 'no date' : `${bucketOf(age)} days`];
    }),
  ]
    .map((line) => line.map(csvCell).join(','))
    .join('\r\n') +
  '\r\n';

/** Reads rows saved in this browser; anything unexpected is dropped. */
export const readSaved = (raw: string | null): SheetRow[] => {
  try {
    const data: unknown = JSON.parse(raw ?? '[]');
    if (!Array.isArray(data)) return [];
    return data
      .filter((r): r is SheetRow => Boolean(r) && typeof r.shop === 'string' && typeof r.salesman === 'string' && Number.isFinite(r.amount) && r.amount > 0 && typeof r.billDate === 'string')
      .map((r) => ({ shop: r.shop, salesman: r.salesman, amount: r.amount, billDate: toUtc(r.billDate) === null ? '' : r.billDate }))
      .slice(0, MAX_ROWS);
  } catch {
    return [];
  }
};

/** Invented shops, so a visitor sees a finished sheet before typing. */
export const exampleRows = (today: string): SheetRow[] => [
  { shop: 'Example General Store', salesman: 'Salesman A', amount: 18500, billDate: addDays(today, -41) },
  { shop: 'Example Karyana', salesman: 'Salesman A', amount: 7200, billDate: addDays(today, -12) },
  { shop: 'Example Bakers', salesman: 'Salesman B', amount: 26000, billDate: addDays(today, -23) },
  { shop: 'Example Cold Corner', salesman: 'Salesman B', amount: 4300, billDate: addDays(today, -3) },
];
