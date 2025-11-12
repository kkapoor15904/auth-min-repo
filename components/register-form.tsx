'use client';

import { registerAction } from '@/lib/auth/actions';

export default function RegisterForm() {
  return (
    <form action={registerAction}>
      <input type="text" id="username" name="username" placeholder="Username" />
      <input
        type="password"
        id="password"
        name="password"
        placeholder="Password"
      />
      <button type="submit">Register</button>
    </form>
  );
}
