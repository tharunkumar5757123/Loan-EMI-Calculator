import Field from './Field'

function LoanForm({ values, onChange, getError }) {
  return (
    <form className="grid gap-6 p-6 sm:p-12" noValidate>
      <Field
        id="amount"
        label="Loan amount"
        name="amount"
        value={values.amount}
        onChange={onChange}
        prefix="₹"
        error={getError('amount')}
        min="1"
      />
      <Field
        id="rate"
        label="Interest rate"
        name="rate"
        value={values.rate}
        onChange={onChange}
        suffix="% p.a."
        error={getError('rate')}
        min="0"
        step="0.01"
      />
      <Field
        id="tenure"
        label="Loan tenure"
        name="tenure"
        value={values.tenure}
        onChange={onChange}
        suffix="Years"
        error={getError('tenure')}
        min="0.1"
        step="0.1"
      />
    </form>
  )
}

export default LoanForm
