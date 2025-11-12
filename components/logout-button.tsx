'use client';

import { logoutAction } from '@/lib/auth/actions';
import { startTransition } from 'react';

export default function LogoutButton({
  onClick,
  ...props
}: React.ComponentProps<'button'>) {
  return (
    <button
      {...props}
      onClick={(e) => {
        onClick?.(e);
        startTransition(() => {
          logoutAction();
        });
      }}
    >
      Logout
    </button>
  );
}
