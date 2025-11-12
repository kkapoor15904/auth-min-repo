import authClient from '@/lib/auth/client';
import Link from 'next/link';
import { Suspense } from 'react';

export default function Navbar() {
  return (
    <nav className="container mx-auto py-5 flex flex-row gap-2">
      <Link href="/">Home</Link>
      <Suspense fallback="Loading session...">
        <SessionContainer />
      </Suspense>
    </nav>
  );
}

async function SessionContainer() {
  const session = await authClient.getSession();

  if (!session)
    return (
      <>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </>
    );

  return <Link href="/protected">Protected</Link>;
}
