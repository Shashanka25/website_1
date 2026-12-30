'use client';
import { useState, type ReactNode } from 'react';

type Props = {
  className: string;
  children: ReactNode;
};

/**
 * The studio is fictional, so there is nobody to send an inquiry to. The form
 * checks what was typed and says so, and nothing leaves the browser.
 */
export default function InquiryForm({ className, children }: Props) {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div role="status">
        <p className="headline-md">Thank you.</p>
        <p className="body-md" style={{ color: 'var(--on-surface-variant)' }}>
          Lumina is a demonstration site, so your inquiry was not sent or stored anywhere.
        </p>
      </div>
    );
  }

  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        setDone(true);
      }}
    >
      {children}
    </form>
  );
}
