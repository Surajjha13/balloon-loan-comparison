# Balloon loan comparison

Paste two or more loan offers and see the monthly payment, what is still owed when the balloon falls due, and the interest paid up to then.

**Use it here: https://surajjha13.github.io/balloon-loan-comparison/**

It runs in the browser with no dependencies, no analytics and no server.

## Reading the result

The payment is set as if the loan ran for the full amortization. The balloon is the balance left after the last payment before the due date, and it has to be paid or refinanced in one go.

A lower payment often hides a larger balloon. Offers with different due dates are not directly comparable on interest, because the shorter one has simply had less time to charge it.

## The formula

With monthly rate r, payment P = L × r ÷ (1 − (1 + r)^−n). The balance after k payments is L × (1 + r)^k − P × ((1 + r)^k − 1) ÷ r.

A lender rounds each payment to the cent, so its figure can differ by a few cents. Fees, taxes and insurance are not included, and this is not financial advice.

For a month-by-month schedule, use the [balloon loan calculator](https://loanstructures.com/balloon-loan-calculator/). To test an offer against current terms, there is a [balloon offer checker](https://loanstructures.com/balloon-offer-checker/).

## Data files

| File | Rows | What it holds |
|---|---:|---|
| `data/balloon-factors` (`.csv`, `.json`) | 528 | Payment and balloon per $1,000 borrowed, for rates from 4% to 12%, four amortizations and four due dates |

## Use the code

Plain ES modules for browsers and Node 18+. `npm test` runs the tests.

```js
import { payment, balance } from './lib/loan-comparison.js';

payment(300000, 0.065, 360);     // 1896.20
balance(300000, 0.065, 360, 60); // 280832.93
```

## License

Code: [MIT](LICENSE). Data files in `data/`: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with credit to [LoanStructures](https://loanstructures.com/). Made by the author of [LoanStructures](https://loanstructures.com/).
