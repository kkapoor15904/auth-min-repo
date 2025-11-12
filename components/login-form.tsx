'use client';

import { loginAction } from '@/lib/auth/actions';

export default function LoginForm() {
  return (
    <form action={loginAction}>
      <input type="text" id="username" name="username" placeholder="Username" />
      <input
        type="password"
        id="password"
        name="password"
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
}
