import { useState } from 'react';
import { checkName, checkMobile, checkEmail } from './validate.js';

export default function SignUpForm() {
  const [values, setValues] = useState({ name: '', mobile: '', email: '' });
  const [errors, setErrors] = useState({});
  const [created, setCreated] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {
      name: checkName(values.name),
      mobile: checkMobile(values.mobile),
      email: checkEmail(values.email),
    };
    setErrors(nextErrors);
    setCreated(Object.values(nextErrors).some(Boolean)
      ? '' : `Account created for ${values.name.trim()}.`);
  }

  return (
    <form className="stack" onSubmit={handleSubmit} noValidate>
      {[
        ['name', 'Full name', 'text', 'name'],
        ['mobile', 'Mobile number', 'tel', 'tel'],
        ['email', 'Email', 'email', 'email'],
      ].map(([key, label, type, autoComplete]) => (
        <div className="field" key={key}>
          <label htmlFor={`signup-${key}`}>{label}</label>
          <input id={`signup-${key}`} type={type} autoComplete={autoComplete}
            value={values[key]}
            onChange={(event) => setValues({ ...values, [key]: event.target.value })}
            aria-invalid={Boolean(errors[key])}
            aria-describedby={errors[key] ? `signup-${key}-error` : undefined} />
          {errors[key] && <p className="field-error" id={`signup-${key}-error`}>{errors[key]}</p>}
        </div>
      ))}
      <button type="submit">Create account</button>
      <p className="result" role="status">{created}</p>
    </form>
  );
}
