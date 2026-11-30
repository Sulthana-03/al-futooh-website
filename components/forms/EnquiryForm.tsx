'use client';

import type { FormEvent } from 'react';
import Icon from '@/components/ui/Icon';
import { site } from '@/lib/content';

/** Opens the visitor's email app with the message ready to send (no server needed). */
export default function EnquiryForm() {

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`);
    window.location.href = `mailto:${site.emails.sales}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="form" id="enquiry" onSubmit={send}>
      <h2>Send an enquiry</h2>
      <label>
        Your name <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email address <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        How can we help? <textarea name="message" rows={5} required />
      </label>
      <button className="btn btn--solid" type="submit">
        Send enquiry <Icon name="arrow" />
      </button>
      <p className="form__note">{`This opens your email app with the message ready to send to ${site.emails.sales}.`}</p>
    </form>
  );
}
