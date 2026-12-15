const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function Results({ result }) {
  return (
    <aside
      className="flex min-h-[360px] flex-col bg-gradient-to-br from-teal-700 to-teal-900 p-6 text-white sm:p-12"
      aria-live="polite"
    >
      <div className="grid gap-2">
        <span className="text-sm font-bold uppercase tracking-[0.08em] text-teal-100">
          Monthly EMI
        </span>
        <strong className="text-4xl font-bold tracking-tight sm:text-5xl">
          {result ? currencyFormatter.format(result.emi) : '—'}
        </strong>
        <small className="text-teal-200">Estimated monthly payment</small>
      </div>

      <dl className="my-9">
        <div className="flex justify-between gap-5 border-t border-white/25 py-4">
          <dt className="text-teal-100">Total interest</dt>
          <dd className="font-bold text-right">
            {result ? currencyFormatter.format(result.totalInterest) : '—'}
          </dd>
        </div>
        <div className="flex justify-between gap-5 border-t border-white/25 py-4">
          <dt className="text-teal-100">Total payment</dt>
          <dd className="font-bold text-right">
            {result ? currencyFormatter.format(result.totalPayment) : '—'}
          </dd>
        </div>
      </dl>

      <p className="mt-auto text-xs leading-5 text-teal-200">
        Values are rounded to the nearest rupee and are for estimation only.
      </p>
    </aside>
  )
}

export default Results
