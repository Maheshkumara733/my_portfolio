import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { contactConfig, personalInfo } from '../../data/personalInfo';
import { isValidEmail } from '../../utils/helpers';
import Button from '../common/Button';

const initial = { name: '', email: '', subject: '', message: '' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!isValidEmail(v.email)) e.email = 'Please enter a valid email address.';
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.';
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

/**
 * Contact form with client-side validation.
 * - If contactConfig.formEndpoint is set, POSTs JSON to it and reports the real result.
 * - Otherwise opens the visitor's email app with the message pre-filled (never fakes "sent").
 */
export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const update = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };
  const blur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields.' });
      return;
    }

    if (!contactConfig.formEndpoint) {
      const body = `${values.message}\n\n— ${values.name} (${values.email})`;
      window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        values.subject,
      )}&body=${encodeURIComponent(body)}`;
      setStatus({
        type: 'info',
        text: 'Your email app should open with the message ready — just hit send there.',
      });
      return;
    }

    setStatus({ type: 'loading', text: 'Sending…' });
    try {
      const res = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setValues(initial);
      setTouched({});
      setStatus({ type: 'success', text: 'Thanks! Your message has been sent.' });
    } catch {
      setStatus({
        type: 'error',
        text: `Couldn’t send right now. Please email ${personalInfo.email} directly.`,
      });
    }
  };

  const field = (name, label, props = {}) => {
    const Tag = props.as === 'textarea' ? 'textarea' : 'input';
    const { as: _as, ...rest } = props;
    const err = touched[name] && errors[name];
    return (
      <div className={`field ${err ? 'has-error' : ''} ${props.as === 'textarea' ? 'field--full' : ''}`}>
        <label htmlFor={`cf-${name}`}>{label}</label>
        <Tag
          id={`cf-${name}`}
          name={name}
          value={values[name]}
          onChange={update}
          onBlur={blur}
          aria-invalid={!!err}
          aria-describedby={err ? `cf-${name}-err` : undefined}
          {...rest}
        />
        {err && (
          <span id={`cf-${name}-err`} className="field__error">
            {err}
          </span>
        )}
      </div>
    );
  };

  const StatusIcon = { success: CheckCircle2, error: AlertCircle, loading: Loader2, info: CheckCircle2 }[status.type];

  return (
    <form className="contact-form card" onSubmit={submit} noValidate>
      <div className="contact-form__grid">
        {field('name', 'Your name', { autoComplete: 'name', placeholder: 'Jane Doe' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'jane@company.com' })}
        <div className="field--full">
          {field('subject', 'Subject', { placeholder: 'Project, role or collaboration' })}
        </div>
        {field('message', 'Message', { as: 'textarea', rows: 5, placeholder: 'Tell me a little about it…' })}
      </div>

      <div className="contact-form__footer">
        <Button type="submit" icon={Send} disabled={status.type === 'loading'}>
          {status.type === 'loading' ? 'Sending…' : 'Send Message'}
        </Button>
        {status.text && (
          <p className={`form-status form-status--${status.type}`} role="status" aria-live="polite">
            {StatusIcon && <StatusIcon aria-hidden="true" />}
            {status.text}
          </p>
        )}
      </div>
    </form>
  );
}
