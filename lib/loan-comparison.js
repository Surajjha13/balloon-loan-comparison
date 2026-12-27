import { fields, lines, number } from './lines.js';
export const columns = ['Offer', 'Loan', 'Rate', 'Monthly payment', 'Balloon due', 'Balloon share', 'Interest paid by then'];
/** Level monthly payment. rate is yearly as a decimal, months the amortization. */
export function payment(loan, rate, months) {
  const r = rate / 12;
  return r === 0 ? loan / months : (loan * r) / -Math.expm1(-months * Math.log1p(r));
}
/** What is still owed after `paid` payments: the balloon. */
export function balance(loan, rate, months, paid) {
  const r = rate / 12, p = payment(loan, rate, months);
  return r === 0 ? loan - p * paid : loan - (p - loan * r) * (Math.expm1(paid * Math.log1p(r)) / r);
}
const months = (text = '') => {
  const m = /^([\d.]+)\s*(y|yr|yrs|years?|m|mo|months?)?$/i.exec(text.trim());
  if (!m) return null;
  const n = Number(m[1]) * (/^m/i.test(m[2] ?? '') ? 1 : 12);
  return Number.isInteger(n) && n >= 1 && n <= 600 ? n : null;
};
const money = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** Lines such as "Bank A, 300000, 6.5%, 30y, 5y": name, loan, rate, amortization, balloon. Plain numbers are years. */
export function run(text) {
  const rows = lines(text).map((input) => {
    const parts = fields(input);
    const [loanText, rateText, amortText, balloonText] = parts.slice(-4);
    const loan = number(loanText ?? ''), rate = number((rateText ?? '').replace(/\s*%$/, ''));
    const amort = months(amortText), due = months(balloonText);
    if (parts.length < 4 || !(loan > 0) || rate === null || rate < 0 || rate > 50 || !amort || !due) return { input, error: 'Needs loan, rate %, amortization and balloon, like 300000, 6.5%, 30y, 5y' };
    if (due > amort) return { input, error: 'The balloon cannot fall after the loan is paid off' };
    const p = payment(loan, rate / 100, amort), b = Math.max(0, balance(loan, rate / 100, amort, due));
    return { input, interest: p * due + b - loan, cells: [parts.slice(0, -4).join(' '), money(loan), `${rate}%`, money(p), money(b), `${((b / loan) * 100).toFixed(1)}%`, money(p * due + b - loan)] };
  });
  return { rows, note: `${rows.filter((r) => !r.error).length} of ${rows.length} offers worked out` };
}
