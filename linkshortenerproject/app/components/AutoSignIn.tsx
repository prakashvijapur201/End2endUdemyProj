'use client'

import { useEffect, useRef } from 'react';
import { SignInButton } from '@clerk/nextjs';
import { useSearchParams } from 'next/navigation';

export default function AutoSignIn() {
  const params = useSearchParams();
  const open = params?.get('signin') === 'true';
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      // click the hidden SignInButton to open Clerk's modal
      setTimeout(() => btnRef.current?.click(), 50);
    }
  }, [open]);

  return (
    <SignInButton mode="modal">
      <button aria-hidden id="clerk-auto-signin" ref={btnRef} style={{ display: 'none' }}>
        Sign in
      </button>
    </SignInButton>
  );
}
