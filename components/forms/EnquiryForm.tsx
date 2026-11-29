'use client';

import type { FormEvent } from 'react';
import Icon from '@/components/ui/Icon';
import { site } from '@/lib/content';
import { getT, type Lang } from '@/lib/i18n';

/** Opens the visitor's email app with the message ready to send (no server needed). */
export default function EnquiryForm({ lang }: { lang: Lang }) {
  const t = getT(lang);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`);
    window.location.href = `mailto:${site.emails.sales}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="form" id="enquiry" onSubmit={send}>
      <h2>{t('Send an enquiry')}</h2>
      <label>
        {t('Your name')} <input name="name" autoComplete="name" required />
      </label>
      <label>
        {t('Email address')} <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {t('How can we help?')} <textarea name="message" rows={5} required />
      </label>
      <button className="btn btn--solid" type="submit">
        {t('Send enquiry')} <Icon name="arrow" />
      </button>
      <p className="form__note">{t(`This opens your email app with the message ready to send to ${site.emails.sales}.`)}</p>
    </form>
  );
}
