'use client';

import { useRef, useState, type FocusEvent, type FormEvent } from 'react';
import Icon from '@/components/ui/Icon';
import ThankYou from '@/components/ui/ThankYou';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

// the rules for each box; each gives back a message when the box is not right
const check = (text: (key: string) => string, only?: keyof Errors): Errors => {
  const found: Errors = {};
  const rules: [keyof Errors, boolean, string][] = [
    ['name', !text('name'), 'Please enter your name.'],
    ['email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text('email')), text('email') ? 'Please enter a valid email address.' : 'Please enter your email address.'],
    ['message', text('message').length < 5, text('message') ? 'Please write a little more so we can help.' : 'Please tell us how we can help.'],
  ];
  for (const [key, wrong, message] of rules) if (wrong && (!only || only === key)) found[key] = message;
  return found;
};

/** Checks the enquiry and thanks the visitor. It does not send anything yet: the backend will receive it later. */
export default function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);
  const typed = useRef(new Set<string>()); // the boxes the visitor has typed in

  const values = (target: HTMLFormElement) => {
    const data = new FormData(target);
    return (key: string) => String(data.get(key) ?? '').trim();
  };

  // a red message goes away as soon as the visitor starts fixing that box
  const fixing = (event: FormEvent<HTMLFormElement>) => {
    const name = (event.target as HTMLInputElement).name as keyof Errors;
    typed.current.add(name);
    setErrors((old) => (old[name] ? { ...old, [name]: undefined } : old));
  };

  // a box is checked when the visitor leaves it, but only if they typed something in it
  const leaving = (event: FocusEvent<HTMLFormElement>) => {
    const name = (event.target as unknown as HTMLInputElement).name as keyof Errors;
    if (!typed.current.has(name)) return;
    const found = check(values(event.currentTarget), name);
    setErrors((old) => ({ ...old, [name]: found[name] }));
  };

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = values(event.currentTarget);
    const found = check(text);
    setErrors(found);
    if (Object.keys(found).length) {
      // wait until the error marks are on the page, then go to the first box that needs attention
      window.setTimeout(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    // No server yet: the details are only checked here. When the backend is ready, send `new FormData(form)` to it at this point.
    event.currentTarget.reset();
    typed.current.clear();
    setSent(true);
  };

  const error = (key: keyof Errors) => (errors[key] ? <span className="field__error" id={`${key}-error`}>{errors[key]}</span> : null);
  const invalid = (key: keyof Errors) => ({ 'aria-invalid': errors[key] ? true : undefined, 'aria-describedby': errors[key] ? `${key}-error` : undefined });

  return (
    <form className="form" id="enquiry" ref={form} onSubmit={send} onChange={fixing} onBlur={leaving} noValidate>
      <h2>Send an enquiry</h2>
      <label>
        Your name
        <input name="name" autoComplete="name" {...invalid('name')} />
        {error('name')}
      </label>
      <label>
        Email address
        <input name="email" type="email" autoComplete="email" {...invalid('email')} />
        {error('email')}
      </label>
      <label>
        How can we help?
        <textarea name="message" rows={5} {...invalid('message')} />
        {error('message')}
      </label>
      <button className="btn btn--solid" type="submit">
        Send enquiry <Icon name="arrow" />
      </button>
      {sent && <ThankYou title="Enquiry sent" text="Thank you! Your enquiry has been submitted. We will get back to you soon." onClose={() => setSent(false)} />}
    </form>
  );
}
