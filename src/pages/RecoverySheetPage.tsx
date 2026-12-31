import React from 'react';
import { Download, Plus, Printer, Trash2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Button, ButtonLink } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import {
  BUCKETS,
  MAX_ROWS,
  ageInDays,
  bucketOf,
  exampleRows,
  groupBySalesman,
  localToday,
  parseAmount,
  parsePaste,
  readSaved,
  toCsv,
  totalsByBucket,
  type SheetRow,
} from '../lib/recoverySheet';
import type { PageProps } from './types';

export const RECOVERY_XLSX_URL = '/recovery-sheet-distributor.xlsx';
const STORAGE_KEY = 'recovery-sheet-v1';
const pkr = (n: number) => `Rs ${n.toLocaleString('en-US')}`;
const field =
  'min-h-[44px] w-full rounded-md border border-[var(--border-strong)] bg-[var(--surface-1)] px-3 py-2 text-base text-[var(--text)] placeholder:text-[var(--text-faint)]';

const H2: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <h2 id={id} className="font-serif-display text-3xl text-[var(--text)] sm:text-4xl">
    {children}
  </h2>
);

/** Each message is copied and sent by the visitor; this page sends nothing. */
const MESSAGES = [
  {
    when: 'Bill ki tareekh par',
    text: 'Assalam-o-Alaikum. Aap ka [raqam] ka bill aaj due hai. Jab payment ho jaye to receipt bhej dein. Shukriya.',
  },
  {
    when: '7 din baad',
    text: 'Assalam-o-Alaikum. Aap ka [raqam] baqaya hai, bill [tareekh] ka hai. Agar payment kar chuke hain to receipt bhej dein, warna bata dein ke salesman kis din aaye. Shukriya.',
  },
  {
    when: '15 din baad',
    text: 'Assalam-o-Alaikum. [raqam] ka baqaya ab 15 din ka ho gaya hai. Agar hisaab mein koi farq hai to bata dein, hum mil kar dekh lete hain. Payment ki tareekh confirm kar dein. Shukriya.',
  },
];

export const RecoverySheetPage: React.FC<PageProps> = ({ onNotify }) => {
  // Empty on the server and first paint; the date and saved rows exist only in the browser.
  const [today, setToday] = React.useState<string | null>(null);
  const [rows, setRows] = React.useState<SheetRow[]>([]);
  const [isExample, setIsExample] = React.useState(true);
  const [draft, setDraft] = React.useState({ shop: '', salesman: '', amount: '', billDate: '' });
  const [paste, setPaste] = React.useState('');
  /** The list before the last removal, so one wrong tap can be undone. */
  const [undo, setUndo] = React.useState<SheetRow[] | null>(null);
  const undoRef = React.useRef<HTMLButtonElement>(null);
  const [error, setError] = React.useState<string | null>(null);
  const shopRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const date = localToday();
    let saved: SheetRow[] = [];
    try {
      saved = readSaved(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      /* storage blocked: the sheet still works until the tab closes */
    }
    setToday(date);
    setIsExample(saved.length === 0);
    setRows(saved.length ? saved : exampleRows(date));
  }, []);

  const save = (next: SheetRow[]) => {
    setRows(next);
    setIsExample(false);
    try {
      if (next.length) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* see above */
    }
  };

  const own = isExample ? [] : rows;
  const append = (added: SheetRow[]) => {
    if (own.length + added.length > MAX_ROWS) {
      setError(`This sheet holds up to ${MAX_ROWS} shops. Use the Excel file for a longer list.`);
      return false;
    }
    setError(null);
    setUndo(null);
    save([...own, ...added]);
    return true;
  };

  const addRow = (event: React.FormEvent) => {
    event.preventDefault();
    const amount = parseAmount(draft.amount);
    if (!draft.shop.trim() || amount === null) {
      setError('Dukan ka naam aur raqam likhein. (Enter a shop name and an amount.)');
      return;
    }
    if (append([{ shop: draft.shop.trim(), salesman: draft.salesman.trim(), amount, billDate: draft.billDate }])) {
      setDraft({ shop: '', salesman: draft.salesman, amount: '', billDate: '' });
      shopRef.current?.focus();
    }
  };

  const addPasted = () => {
    const result = parsePaste(paste);
    if (!result.rows.length) {
      setError('No rows found. Copy four columns from Excel: shop, salesman, amount, bill date.');
      return;
    }
    if (append(result.rows)) {
      setPaste('');
      const notes = [
        result.skipped ? `${result.skipped} line(s) skipped: no shop or amount` : '',
        result.badDates ? `${result.badDates} date(s) could not be read` : '',
      ].filter(Boolean);
      if (notes.length) setError(`${result.rows.length} added. ${notes.join('. ')}.`);
      else onNotify(`${result.rows.length} shops added`, 'success');
    }
  };

  const removeTo = (next: SheetRow[]) => {
    setUndo(rows);
    setError(null);
    save(next);
  };
  // Focus goes to Undo, never to the next shop's Remove button.
  React.useEffect(() => {
    if (undo) undoRef.current?.focus({ preventScroll: true });
  }, [undo]);

  const downloadCsv = () => {
    if (!today) return;
    const url = URL.createObjectURL(new Blob([toCsv(rows, today)], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `recovery-sheet-${today}.csv`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const totals = totalsByBucket(rows, today ?? '');
  const groups = groupBySalesman(rows, today ?? '');
  const total = rows.reduce((sum, row) => sum + row.amount, 0);

  return (
    <>
      <div className="no-print">
        <PageHeader
          eyebrow="Free tool · No sign-up"
          breadcrumbs={[{ name: 'Recovery sheet' }]}
          title={
            <>
              Distributor <em className="text-[var(--accent)]">recovery sheet</em>
            </>
          }
          intro={
            <>
              <p lang="ur-Latn">
                Kis dukan ka kitna udhaar hai, kitne din purana hai, aur aaj kaun sa salesman kahan jaye. List banayein, print karein,
                salesman ko dein.
              </p>
              <p className="mt-3">
                A free daily recovery list for distributors and wholesalers: outstanding balance by shop, by age and by salesman. Use it here
                or in Excel.
              </p>
            </>
          }
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#sheet" variant="primary" size="lg">
              Sheet banayein
            </ButtonLink>
            <ButtonLink href={RECOVERY_XLSX_URL} download variant="secondary" size="lg">
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download the Excel file</span>
            </ButtonLink>
          </div>
        </PageHeader>
      </div>

      <Container className="recovery-sheet pb-24">
        <section id="sheet" aria-labelledby="sheet-h" className="scroll-mt-28">
          <div className="no-print">
            <H2 id="sheet-h">Your sheet</H2>
            <p className="mt-3 max-w-[70ch] text-[var(--text-muted)]">
              Yeh list sirf aap ke isi phone ya computer ke browser mein rehti hai; yeh page isay kahin nahi bhejta. Your list stays in this
              browser. On a shared computer, clear it when you finish.
            </p>

            <form onSubmit={addRow} noValidate className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1.3fr_1fr_1.1fr_auto] lg:items-end">
              <label className="text-sm text-[var(--text-muted)]">
                Dukan / Shop
                <input ref={shopRef} className={`${field} mt-1`} maxLength={80} value={draft.shop} onChange={(e) => setDraft({ ...draft, shop: e.target.value })} />
              </label>
              <label className="text-sm text-[var(--text-muted)]">
                Salesman
                <input className={`${field} mt-1`} maxLength={40} value={draft.salesman} onChange={(e) => setDraft({ ...draft, salesman: e.target.value })} />
              </label>
              <label className="text-sm text-[var(--text-muted)]">
                Baqaya (PKR)
                <input className={`${field} mt-1`} inputMode="decimal" maxLength={16} value={draft.amount} onChange={(e) => setDraft({ ...draft, amount: e.target.value })} />
              </label>
              <label className="text-sm text-[var(--text-muted)]">
                Bill ki tareekh / Date
                <input type="date" className={`${field} mt-1`} value={draft.billDate} onChange={(e) => setDraft({ ...draft, billDate: e.target.value })} />
              </label>
              <Button type="submit">
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add</span>
              </Button>
            </form>

            <details className="mt-4">
              <summary className="cursor-pointer py-2 text-sm text-[var(--accent)]">Paste a list from Excel</summary>
              <label className="mt-2 block text-sm text-[var(--text-muted)]">
                Four columns, in this order: shop, salesman, amount, bill date (day/month/year). Rows from our Excel file also work: copy from Shop to Baqaya.
                <textarea rows={4} className={`${field} type-mono mt-1`} value={paste} onChange={(e) => setPaste(e.target.value)} />
              </label>
              <Button variant="secondary" className="mt-2" onClick={addPasted}>
                Add these rows
              </Button>
            </details>
            <p role="alert" className="mt-3 min-h-[1.5rem] text-sm text-[var(--text)]">
              {error}
            </p>
            {undo && (
              <p className="fixed bottom-4 left-4 z-40 flex items-center gap-3 rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] p-2 pl-4 text-sm text-[var(--text)]">
                <span role="status">{undo.length - rows.length} removed.</span>
                <Button
                  ref={undoRef}
                  size="md"
                  variant="secondary"
                  onClick={() => {
                    save(undo);
                    setUndo(null);
                    shopRef.current?.focus({ preventScroll: true });
                  }}
                >
                  Undo / Wapas layein
                </Button>
              </p>
            )}
          </div>

          {today && (
            <>
              {isExample && (
                <p className="mt-2 rounded-md border border-[var(--border-strong)] p-3 text-sm text-[var(--text-muted)]">
                  Example with invented shops. It disappears when you add your first shop.
                </p>
              )}
              <p className="print-only text-lg font-semibold">Recovery summary (owner), {today}</p>

              <dl className="recovery-totals mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {[...BUCKETS.filter((b) => b !== 'no date' || totals[b] > 0).map((b) => [b === 'no date' ? 'No date' : `${b} days`, totals[b]] as const), ['Total', total] as const].map(
                  ([label, amount]) => (
                    <div key={label} className="rounded-md border border-[var(--border)] bg-[var(--surface-1)] p-4">
                      <dt className="text-sm text-[var(--text-muted)]">{label}</dt>
                      <dd className="mt-1 text-xl font-medium tabular-nums text-[var(--text)]">{pkr(amount)}</dd>
                    </div>
                  ),
                )}
              </dl>

              {rows.length === 0 && <p className="mt-8 text-[var(--text-muted)]">Abhi koi dukan nahi. Upar pehli dukan likhein.</p>}
              {groups.map((group) => (
                <section key={group.name.toLowerCase()} aria-label={`List for ${group.name}`} className="recovery-group mt-10">
                  <h3 className="flex flex-wrap items-baseline justify-between gap-x-6 text-xl font-medium text-[var(--text)]">
                    <span>{group.name}</span>
                    <span className="print-only text-base">{today}</span>
                    <span className="text-base tabular-nums text-[var(--text-muted)]">{pkr(group.total)}</span>
                  </h3>
                  <table className="mt-3 w-full text-left text-sm">
                    <thead className="text-[var(--text-muted)]">
                      <tr className="border-b border-[var(--border-strong)]">
                        <th scope="col" className="py-2 pr-3 font-medium">Shop</th>
                        <th scope="col" className="py-2 pr-3 text-right font-medium">Baqaya</th>
                        <th scope="col" className="py-2 pr-3 text-right font-medium">Days</th>
                        <th scope="col" className="print-cell py-2 pr-3 font-medium">Received</th>
                        <th scope="col" className="print-cell py-2 font-medium">Next date / sign</th>
                        <th scope="col" className="no-print w-11 py-2">
                          <span className="visually-hidden">Remove</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.rows.map((row) => {
                        const age = ageInDays(row.billDate, today);
                        const old = bucketOf(age) === '30+';
                        return (
                          <tr key={rows.indexOf(row)} className="border-b border-[var(--border)]">
                            <td className="break-words py-2 pr-3 text-[var(--text)]">{row.shop}</td>
                            <td className="whitespace-nowrap py-2 pr-3 text-right tabular-nums text-[var(--text)]">{pkr(row.amount)}</td>
                            <td className={`whitespace-nowrap py-2 pr-3 text-right tabular-nums ${old ? 'font-semibold text-[var(--text)]' : 'text-[var(--text-muted)]'}`}>
                              {age ?? '?'}
                              {old && ' !'}
                            </td>
                            <td className="print-cell" />
                            <td className="print-cell" />
                            <td className="no-print text-right">
                              {!isExample && (
                                <button
                                  type="button"
                                  aria-label={`Remove ${row.shop}`}
                                  onClick={() => removeTo(rows.filter((r) => r !== row))}
                                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text)]"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </section>
              ))}

              {rows.length > 0 && (
                <div className="no-print mt-8 flex flex-wrap gap-3">
                  <Button onClick={() => window.print()}>
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>Print karein</span>
                  </Button>
                  <Button variant="secondary" onClick={downloadCsv}>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download for Excel (CSV)</span>
                  </Button>
                  {!isExample && (
                    <Button variant="ghost" onClick={() => removeTo([])}>
                      Clear the whole list
                    </Button>
                  )}
                </div>
              )}
            </>
          )}
        </section>

        <div className="no-print mt-20 space-y-16">
          <section aria-labelledby="use-h">
            <H2 id="use-h">Rozana istemal ka tareeqa</H2>
            <ol lang="ur-Latn" className="mt-5 max-w-[70ch] list-decimal space-y-3 pl-5 text-[var(--text-muted)]">
              <li>Subah list print karein: pehla page aap ka summary, phir har salesman ka alag page, sab se purana baqaya upar.</li>
              <li>Salesman har dukan par “Received” mein wasool ki hui raqam likhe. Paise na milein to agli tareekh likhe.</li>
              <li>Shaam ko cash ko sheet se milayein, phir list update karein: jo dukan clear ho gayi, usay hata dein.</li>
              <li>30 din se purane baqaye par “!” lagta hai. Agla maal dene se pehle us dukan se khud baat karein.</li>
            </ol>
          </section>

          <section aria-labelledby="age-h">
            <H2 id="age-h">Why sort udhaar by age?</H2>
            <p className="mt-5 max-w-[70ch] text-[var(--text-muted)]">
              One total hides the problem. Rs 50,000 from this week is normal credit; Rs 50,000 from two months ago needs a visit. Splitting the
              balance into 0-7, 8-15, 16-30 and 30+ days shows where to send the salesman first. Accountants call this an aging report.
            </p>
          </section>

          <section aria-labelledby="msg-h">
            <H2 id="msg-h">Udhaar yaad dilane ke liye WhatsApp messages</H2>
            <p className="mt-3 text-[var(--text-muted)]">Copy karein, raqam aur tareekh likhein, aur apne number se bhejein.</p>
            <ul className="mt-5 grid gap-4 lg:grid-cols-3">
              {MESSAGES.map((message) => (
                <li key={message.when} className="rounded-md border border-[var(--border)] bg-[var(--surface-1)] p-5">
                  <h3 className="font-medium text-[var(--text)]">{message.when}</h3>
                  <p lang="ur-Latn" className="mt-2 select-all text-[var(--text-muted)]">{message.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="by-h" className="border-t border-[var(--border)] pt-10">
            <H2 id="by-h">Who made this?</H2>
            <p className="mt-5 max-w-[70ch] text-[var(--text-muted)]">
              I am Muhammad Abdullah, a computer science student at NUST, Islamabad. I am also building{' '}
              <a href="/projects/baqaya" className="text-link">
                Baqaya
              </a>
              , a recovery desk where each salesman sees his own list on his phone. It is in testing and has no customers yet. If you run a
              distribution business, <a href="/contact" className="text-link">tell me how you keep track of udhaar today</a>.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
};
