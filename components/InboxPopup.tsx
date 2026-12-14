'use client';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// "Check your inbox" pop-up, shown once per browser right after a signup (texts validated by the founder, 2026-12-14).
// NewsletterForm opens it when MailCheap's frame says { type: 'mailcheap:joined' }.
const SEEN = 'hc_inbox_popup_seen';

export function shouldShowInboxPopup(): boolean {
  try {
    if (localStorage.getItem(SEEN)) return false;
    localStorage.setItem(SEEN, '1');
  } catch {}
  return true;
}

export function InboxPopup({ onClose }: { onClose: () => void }) {
  const ok = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    ok.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);
  return createPortal(
    <div className="inbox-pop" role="dialog" aria-modal="true" aria-labelledby="inbox-pop-title" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="inbox-pop__card">
        <img className="inbox-pop__cat" src="/cats/read.svg" alt="" width={96} height={96} />
        <h2 id="inbox-pop-title" className="inbox-pop__title">Check your inbox 📬</h2>
        <p>I just sent you an email.</p>
        <p>Open it to start getting my letters.</p>
        <p className="inbox-pop__hint">Not there? Check Promotions or Spam.</p>
        <div className="inbox-pop__actions">
          <a className="btn" href="https://mail.google.com/mail/u/0/#inbox" target="_blank" rel="noopener noreferrer" onClick={onClose}>Open Gmail</a>
          <button ref={ok} type="button" className="btn btn--quiet" onClick={onClose}>Got it</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
