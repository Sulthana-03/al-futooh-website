'use client';

import { useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import Icon from '@/components/ui/Icon';
import ThankYou from '@/components/ui/ThankYou';
import type { Job } from '@/lib/content';

const MAX_CV_MB = 5;
const CV_TYPES = ['pdf', 'doc', 'docx'];
const GENERAL = 'general';

const experience = ['Less than 1 year', '1 to 2 years', '3 to 5 years', '6 to 10 years', 'More than 10 years'];
const education = ['High school', 'Diploma', "Bachelor's degree", "Master's degree", 'Doctorate', 'Other'];
const availability = ['Immediately', 'Within 2 weeks', 'Within 1 month', 'More than 1 month'];

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'location' | 'experience' | 'education' | 'cv' | 'consent', string>>;

// the rules for the boxes that are typed in or chosen; each gives back a message when the box is not right
const check = (text: (key: string) => string, only?: keyof Errors): Errors => {
  const found: Errors = {};
  const digits = text('phone').replace(/\D/g, '');
  const rules: [keyof Errors, boolean, string][] = [
    ['name', !text('name'), 'Please enter your full name.'],
    ['email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text('email')), text('email') ? 'Please enter a valid email address.' : 'Please enter your email address.'],
    ['phone', !/^[+\d\s().-]+$/.test(text('phone')) || digits.length < 7 || digits.length > 15, text('phone') ? 'Please enter a valid phone number.' : 'Please enter your phone number.'],
    ['location', !text('location'), 'Please tell us where you live.'],
    ['experience', !text('experience'), 'Please select your experience.'],
    ['education', !text('education'), 'Please select your education.'],
  ];
  for (const [key, wrong, message] of rules) if (wrong && (!only || only === key)) found[key] = message;
  return found;
};

/** Job vacancies and the application form of the Careers page. */
export default function CareersBoard({ jobs }: { jobs: Job[] }) {
  const [position, setPosition] = useState(GENERAL);
  const [cv, setCv] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const typed = useRef(new Set<string>()); // the boxes the applicant has typed in or changed

  const apply = (slug: string) => {
    setPosition(slug);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  const chooseCv = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    const ext = file?.name.split('.').pop()?.toLowerCase() ?? '';
    if (file && !CV_TYPES.includes(ext)) {
      setCv(null);
      event.target.value = '';
      setErrors((old) => ({ ...old, cv: 'Please choose a PDF or Word file (.pdf, .doc, .docx).' }));
    } else if (file && file.size > MAX_CV_MB * 1024 * 1024) {
      setCv(null);
      event.target.value = '';
      setErrors((old) => ({ ...old, cv: `This file is larger than ${MAX_CV_MB} MB. Please choose a smaller one.` }));
    } else {
      setCv(file);
      setErrors((old) => ({ ...old, cv: undefined }));
    }
  };

  const removeCv = () => {
    setCv(null);
    const input = form.current?.elements.namedItem('cv') as HTMLInputElement | null;
    if (input) input.value = '';
  };

  // a red message goes away as soon as the applicant starts fixing that box
  const fixing = (event: FormEvent<HTMLFormElement>) => {
    const name = (event.target as HTMLInputElement).name as keyof Errors;
    if (name) typed.current.add(name);
    if (name && name !== 'cv') setErrors((old) => (old[name] ? { ...old, [name]: undefined } : old));
  };

  // a box is checked when the applicant leaves it, so a mistake shows before the end of the form
  const leaving = (event: FocusEvent<HTMLFormElement>) => {
    const name = (event.target as unknown as HTMLInputElement).name as keyof Errors;
    // a box that was only clicked into is left alone; the Submit button catches empty ones
    if (!typed.current.has(name) || !['name', 'email', 'phone', 'location', 'experience', 'education'].includes(name)) return;
    const data = new FormData(event.currentTarget);
    const found = check((key) => String(data.get(key) ?? '').trim(), name);
    setErrors((old) => ({ ...old, [name]: found[name] }));
  };

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? '').trim();
    const found: Errors = check((key) => text(key));
    if (!cv) found.cv = 'Please attach your CV.';
    if (!data.get('consent')) found.consent = 'Please agree so that we may use your details.';
    setErrors(found);
    if (Object.keys(found).length) {
      // wait until the error marks are on the page, then go to the first box that needs attention
      window.setTimeout(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      return;
    }

    // No server yet: the details are only checked here. When the backend is ready, send `new FormData(form)` to it at this point.
    // the form starts again empty and the thank-you box opens
    setSent(true);
    form.current?.reset();
    typed.current.clear();
    setCv(null);
    setAgreed(false);
    setPosition(GENERAL);
    setErrors({});
  };

  const error = (key: keyof Errors) => (errors[key] ? <span className="field__error" id={`${key}-error`}>{errors[key]}</span> : null);
  const invalid = (key: keyof Errors) => ({ 'aria-invalid': errors[key] ? true : undefined, 'aria-describedby': errors[key] ? `${key}-error` : undefined });

  return (
    <>
      <section className="section careers__jobs" id="vacancies">
        <div className="wrap">
          <h2 className="list-title">Current vacancies</h2>
          {jobs.length ? (
            <ul className="jobs">
              {jobs.map((job) => (
                <li key={job.slug} className="job">
                  <div className="job__main">
                    <p className="job__dept">{job.department}</p>
                    <h3>{job.title}</h3>
                    <p className="job__meta">
                      <span><Icon name="pin" /> {job.location}</span>
                      <span><Icon name="clock" /> {job.type}</span>
                    </p>
                    <p className="job__summary">{job.summary}</p>
                    {job.requirements && (
                      <ul className="job__req">
                        {job.requirements.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <button type="button" className="btn btn--solid job__apply" onClick={() => apply(job.slug)}>
                    Apply now <Icon name="arrow" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="jobs__empty">
              <span className="badge">
                <Icon name="search" />
              </span>
              <div>
                <h3>There are no open positions at the moment</h3>
                <p>New vacancies are posted here. You can still send us your application below.</p>
              </div>
              <button type="button" className="btn btn--solid" onClick={() => apply(GENERAL)}>
                Send your CV <Icon name="arrow" />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section careers__apply" id="apply">
        <div className="wrap">
          <div className="apply">
            <div className="apply__intro">
              <h2>Apply now</h2>
              <p>Fill in your details and attach your CV. Fields marked with * are required.</p>
            </div>
            <form className="form apply__form" ref={form} onSubmit={send} onChange={fixing} onBlur={leaving} noValidate>
              <label className="field field--full">
                Position
                <select name="position" value={position} onChange={(event) => setPosition(event.target.value)}>
                  <option value={GENERAL}>General application</option>
                  {jobs.map((job) => (
                    <option key={job.slug} value={job.slug}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                Full name *
                <input name="name" autoComplete="name" {...invalid('name')} />
                {error('name')}
              </label>
              <label className="field">
                Email address *
                <input name="email" type="email" autoComplete="email" {...invalid('email')} />
                {error('email')}
              </label>
              <label className="field">
                Phone number *
                <input name="phone" type="tel" autoComplete="tel" {...invalid('phone')} />
                {error('phone')}
              </label>
              <label className="field">
                Nationality
                <input name="nationality" autoComplete="country-name" />
              </label>
              <label className="field">
                Where do you live? *
                <input name="location" placeholder="City, country" autoComplete="address-level2" {...invalid('location')} />
                {error('location')}
              </label>
              <label className="field">
                Years of experience *
                <select name="experience" defaultValue="" {...invalid('experience')}>
                  <option value="" disabled>
                    Select
                  </option>
                  {experience.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                {error('experience')}
              </label>
              <label className="field">
                Highest education *
                <select name="education" defaultValue="" {...invalid('education')}>
                  <option value="" disabled>
                    Select
                  </option>
                  {education.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                {error('education')}
              </label>
              <label className="field">
                Current or last employer
                <input name="employer" autoComplete="organization" />
              </label>
              <label className="field">
                When can you start?
                <select name="availability" defaultValue="">
                  <option value="">Select</option>
                  {availability.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                Expected salary (KWD)
                <input name="salary" inputMode="numeric" placeholder="Optional" />
              </label>

              <div className="field field--full">
                <span className="field__title" id="cv-title">
                  Your CV *
                </span>
                <label className={`upload${errors.cv ? ' upload--error' : ''}${cv ? ' upload--done' : ''}`}>
                  <input name="cv" type="file" accept=".pdf,.doc,.docx" onChange={chooseCv} aria-labelledby="cv-title" {...invalid('cv')} />
                  <Icon name={cv ? 'check' : 'up'} />
                  <span>{cv ? cv.name : 'Click to choose your CV'}</span>
                  <small>PDF or Word, up to {MAX_CV_MB} MB</small>
                </label>
                {cv && (
                  <button type="button" className="upload__remove" onClick={removeCv}>
                    Remove file
                  </button>
                )}
                {error('cv')}
              </div>

              <label className="field field--full">
                Anything else you would like us to know
                <textarea name="note" rows={4} placeholder="Optional" />
              </label>

              <div className="field field--full">
                <label className="check">
                  <input name="consent" type="checkbox" checked={agreed} onChange={(event) => { setAgreed(event.target.checked); if (event.target.checked) setErrors((old) => ({ ...old, consent: undefined })); }} {...invalid('consent')} />
                  <span>I agree that Al Futooh International Group may use these details to consider my application. *</span>
                </label>
                {error('consent')}
              </div>

              <div className="field field--full apply__actions">
                <button className="btn btn--solid" type="submit">
                  Submit application <Icon name="arrow" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      {sent && <ThankYou title="Application submitted" text="Thank you! Your application has been submitted." onClose={() => setSent(false)} />}
    </>
  );
}
