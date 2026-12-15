# Loan EMI Calculator

A responsive React + Vite calculator for estimating monthly loan payments.

Live Demo: https://loan-emi-calculator-ten-flame.vercel.app/

## Features

- Loan amount, annual interest rate and tenure inputs
- Empty, negative and invalid-value validation
- Monthly EMI, total interest and total payment outputs
- Zero-interest loan support
- Responsive Tailwind CSS layout

## Calculation

The calculator uses the standard reducing-balance EMI formula:

`EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)`

where `P` is the loan amount, `R` is the monthly rate, and `N` is the tenure in months.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Verify

```bash
npm test
npm run lint
npm run build
```
