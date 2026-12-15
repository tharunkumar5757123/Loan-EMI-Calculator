function Field({
  id,
  label,
  name,
  value,
  onChange,
  prefix,
  suffix,
  error,
  ...inputProps
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-bold text-slate-700">
        {label}
      </label>
      <div
        className={`flex min-h-14 items-center rounded-xl border bg-white transition focus-within:border-teal-700 focus-within:ring-3 focus-within:ring-teal-700/15 ${
          error ? 'border-red-600' : 'border-slate-300'
        }`}
      >
        {prefix && (
          <span className="pl-4 font-bold text-slate-500">{prefix}</span>
        )}
        <input
          id={id}
          name={name}
          type="number"
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...inputProps}
          className="min-w-0 w-full border-0 bg-transparent px-3 py-4 text-lg font-semibold text-slate-900 outline-0"
        />
        {suffix && (
          <span className="whitespace-nowrap py-4 pr-4 pl-2 font-bold text-slate-500">
            {suffix}
          </span>
        )}
      </div>
      {error && (
        <span className="text-sm text-red-700" id={`${id}-error`}>
          {error}
        </span>
      )}
    </div>
  )
}

export default Field
