import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Recaptcha from './Recaptcha';
import { CONDUCT_LINKS, limits, stepError, steps } from './volunteerFields';
import { isFormReady, volunteerEntries } from './volunteerLead';
import config from '../data/volunteerForm.json';
import siteProperties from '../data/siteproperties.json';
import './VolunteerForm.css';

function post(action, entries) {
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = action;
  form.acceptCharset = 'UTF-8';
  form.hidden = true;
  entries.forEach(([name, value]) => {
    const field = document.createElement('textarea');
    field.name = name;
    field.value = value;
    form.append(field);
  });
  document.body.append(form);
  form.submit();
}

const shown = (value) => (Array.isArray(value) ? value.join(', ') : value) || 'Not answered';

function VolunteerForm() {
  const [params] = useSearchParams();
  // Salesforce sends the volunteer back to /volunteer/?submitted=1.
  const returned = params.get('submitted') === '1';
  const [screen, setScreen] = useState(returned ? 'complete' : 'intro');
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [sending, setSending] = useState(false);
  const captcha = useRef({ response: '', timestamp: 0 });
  const section = useRef(null);
  const heading = useRef(null);
  const moved = useRef(false);
  const index = steps.findIndex(({ id }) => id === screen);
  const step = steps[index];

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    section.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [screen]);

  useEffect(() => {
    if (!returned) return undefined;
    const timer = setTimeout(() => section.current?.scrollIntoView({ block: 'start' }), 150);
    return () => clearTimeout(timer);
  }, [returned]);

  // Coming back with the browser's Back button must not leave Send disabled.
  useEffect(() => {
    const reset = () => setSending(false);
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  const move = (destination) => {
    moved.current = true;
    captcha.current.response = '';
    setError('');
    setScreen(destination);
  };
  const update = (name, value) => {
    setAnswers((old) => ({ ...old, [name]: value }));
    setError('');
  };
  const toggle = (name, option, on) => {
    const previous = answers[name] ?? [];
    update(name, on ? [...previous, option] : previous.filter((item) => item !== option));
  };

  const back = () => {
    if (editing) { setEditing(false); move('review'); } else if (screen === 'review') move(steps.at(-1).id);
    else move(steps[index - 1]?.id ?? 'intro');
  };

  const submit = (event) => {
    event.preventDefault();
    if (sending) return;
    if (step) {
      const message = stepError(step, answers);
      if (message) { setError(message); return; }
      if (editing) { setEditing(false); move('review'); } else move(steps[index + 1]?.id ?? 'review');
      return;
    }
    const invalid = steps.find((item) => stepError(item, answers));
    if (invalid) {
      setEditing(true);
      move(invalid.id);
      setError(stepError(invalid, answers));
      return;
    }
    if (!captcha.current.response) { setError('Check the "I\'m not a robot" box before sending.'); return; }
    setSending(true);
    post(config.action, volunteerEntries(answers, config, {
      recaptchaResponse: captcha.current.response, timestamp: captcha.current.timestamp,
    }));
  };

  const described = [step?.help && 'vform-help', error && 'vform-error'].filter(Boolean).join(' ') || undefined;
  const props = step && {
    id: `vform-${step.id}`, name: step.id, maxLength: limits[step.id], value: answers[step.id] ?? '',
    'aria-labelledby': 'vform-question', 'aria-describedby': described, 'aria-invalid': error ? true : undefined,
    onChange: (event) => update(step.id, event.target.value),
  };

  let input = null;
  if (step?.type === 'radio' || step?.type === 'checkbox') {
    const multi = step.type === 'checkbox';
    input = (
      <div className={`vform-choices${step.options.length > 6 ? ' two' : ''}`} role={multi ? 'group' : 'radiogroup'} aria-labelledby="vform-question" aria-describedby={described}>
        {step.options.map((option) => (
          <label className="vform-choice" key={option}>
            <input
              type={step.type}
              name={step.id}
              checked={multi ? (answers[step.id]?.includes(option) ?? false) : answers[step.id] === option}
              onChange={(event) => (multi ? toggle(step.id, option, event.target.checked) : update(step.id, option))}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    );
  } else if (step?.type === 'consent') {
    const box = (name, label, note) => (
      <label className="vform-choice">
        <input type="checkbox" checked={answers[name] ?? false} onChange={(event) => update(name, event.target.checked)} />
        <span>{label} <em>{note}</em></span>
      </label>
    );
    input = (
      <div className="vform-choices" role="group" aria-labelledby="vform-question" aria-describedby={described}>
        {box('conduct', 'I reviewed the code of conduct and understand the ethical standards.', '(required)')}
        <p className="vform-links">
          Read the <a href={CONDUCT_LINKS.conduct} target="_blank" rel="noopener noreferrer">anti-harassment and conduct policy</a>,{' '}
          <a href={CONDUCT_LINKS.ethics} target="_blank" rel="noopener noreferrer">ethical standards</a> and our{' '}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
        {box('contactConsent', 'You may email me about volunteering and projects I signed up for.', '(required)')}
        {box('newsletter', 'Send me the weekly newsletter on jobs, grants and volunteer projects, from our Substack. I can opt out any time.', '(optional)')}
      </div>
    );
  } else if (step?.type === 'textarea') {
    input = <textarea {...props} rows="4" placeholder="Type your answer" />;
  } else if (step) {
    input = <input {...props} type={step.type ?? 'text'} placeholder={step.placeholder} />;
  }

  const skippable = step?.optional && !(Array.isArray(answers[step.id]) ? answers[step.id].length : answers[step.id]);

  return (
    <section className="vform-wrap" id="join" ref={section} aria-label="Volunteer sign-up">
      <div className="vform">
        {!isFormReady(config) ? (
          <div className="vform-center">
            <h2>Sign up to volunteer</h2>
            <a className="button accent" href={siteProperties.volunteerFormUrl} target="_blank" rel="noopener noreferrer">Open the sign-up form</a>
          </div>
        ) : screen === 'intro' ? (
          <div className="vform-center">
            <p className="eyebrow">Volunteer sign-up</p>
            <h2 ref={heading} tabIndex={-1}>Join the volunteer network</h2>
            <p>We use your answers to match your skills with nonprofit projects. About three minutes.</p>
            <button type="button" className="button accent" onClick={() => move(steps[0].id)}>Start →</button>
            <p className="vform-muted">One question at a time. You can go back or edit before sending.</p>
          </div>
        ) : screen === 'complete' ? (
          <div className="vform-center">
            <p className="eyebrow">You’re signed up</p>
            <h2 ref={heading} tabIndex={-1}>Thanks for volunteering</h2>
            <p>Check your inbox for a note from us with your next steps. If you don’t see it, check spam.</p>
          </div>
        ) : (
          <form className="vform-screen" onSubmit={submit} noValidate>
            <div className="vform-progress">
              <div className="vform-column">
                <span id="vform-progress-label">{step ? `Question ${index + 1} of ${steps.length}` : 'Review'}</span>
                <progress aria-labelledby="vform-progress-label" value={step ? index : steps.length} max={steps.length} />
              </div>
            </div>
            {/* Only this part scrolls, so the panel and its buttons never move. */}
            <div className="vform-body" key={screen}>
              {step ? (
                <div className="vform-column">
                  <h2 id="vform-question" ref={heading} tabIndex={-1}>{step.title}</h2>
                  <p className="vform-muted">{step.optional ? 'Optional' : 'Required'}{step.help ? <span id="vform-help">. {step.help}</span> : null}</p>
                  {input}
                </div>
              ) : (
                <div className="vform-column">
                  <h2 ref={heading} tabIndex={-1}>Review your answers</h2>
                  <dl className="vform-review">
                    {steps.map(({ id, title, type }) => (
                      <div key={id}>
                        <dt>{type === 'consent' ? 'Consent' : title}</dt>
                        <dd>{type === 'consent' ? `Code of conduct: yes. Email about volunteering: yes. Newsletter: ${answers.newsletter ? 'yes' : 'no'}.` : shown(answers[id])}</dd>
                        <button type="button" className="vform-edit" aria-label={`Edit: ${title}`} onClick={() => { setEditing(true); move(id); }}>Edit</button>
                      </div>
                    ))}
                  </dl>
                  <Recaptcha siteKey={config.recaptchaSiteKey} onChange={(response) => { captcha.current.response = response; setError(''); }} onReady={() => { captcha.current.timestamp = Date.now(); }} />
                </div>
              )}
            </div>
            <div className="vform-footer">
              <div className="vform-column">
                {error && <p className="vform-error" id="vform-error" role="alert">{error}</p>}
                <div className="vform-actions">
                  <button type="button" className="button quiet" onClick={back}>← {editing ? 'Back to review' : 'Back'}</button>
                  <button type="submit" className="button accent" disabled={sending}>
                    {step ? (editing ? 'Save answer' : skippable ? 'Skip for now' : 'Continue') : (sending ? 'Sending' : 'Send')} →
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export default VolunteerForm;
