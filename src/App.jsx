import { useMemo, useState } from 'react'
import LoanForm from './components/LoanForm'
import Results from './components/Results'
import { calculateEmi } from './utils/emi'

const initialValues = {
  amount: '500000',
  rate: '10.5',
  tenure: '5',
}

function App() {
  const [values, setValues] = useState(initialValues)

  const result = useMemo(() => {
    const amount = Number(values.amount)
    const rate = Number(values.rate)
    const tenure = Number(values.tenure)

    if (
      values.amount === '' ||
      values.rate === '' ||
      values.tenure === '' ||
      !Number.isFinite(amount) ||
      !Number.isFinite(rate) ||
      !Number.isFinite(tenure) ||
      amount <= 0 ||
      rate < 0 ||
      tenure <= 0
    ) {
      return null
    }

    return calculateEmi(amount, rate, tenure)
  }, [values])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  function getError(name) {
    const value = values[name]
    const number = Number(value)

    if (value === '') return 'This field is required.'
    if (!Number.isFinite(number)) return 'Enter a valid number.'
    if (name === 'rate' && number < 0) return 'Interest rate cannot be negative.'
    if (name !== 'rate' && number <= 0) return 'Enter a value greater than zero.'
    return ''
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 p-4 sm:p-8">
      <section
        className="w-full max-w-[1060px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
        aria-labelledby="calculator-title"
      >
        <header className="border-b border-slate-200 px-6 py-8 sm:px-12 sm:py-11">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.12em] text-teal-700">
            Personal finance tool
          </span>
          <h1
            id="calculator-title"
            className="mb-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
          >
            Loan EMI Calculator
          </h1>
          <p className="text-base text-slate-500 sm:text-lg">
            Plan your loan with a clear estimate of every monthly payment.
          </p>
        </header>

        <div className="grid md:grid-cols-[1fr_0.9fr]">
          <LoanForm
            values={values}
            onChange={handleChange}
            getError={getError}
          />
          <Results result={result} />
        </div>
      </section>
    </main>
  )
}

export default App
