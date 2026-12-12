// Reusable component: one labelled number input with an inline error message.
export default function InputField({ label, name, value, error, onChange, ...inputProps }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type="number"
        inputMode="decimal"
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`input-field ${error ? 'input-error' : ''}`}
        {...inputProps}
      />
      {/* Conditional rendering: only show the message when there is an error */}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
      
    </div>
  )
}

