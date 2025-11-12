'use server';

import db from '@/db';
import { users } from '@/db/schema';
import { compare, hash } from '@node-rs/bcrypt';
import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { extractFormData } from '../utils';
import authClient from './client';

export async function registerAction(formData: FormData) {
  const parsedData = extractFormData(formData, ['username', 'password']);

  const potentialUser = await db.query.users.findFirst({
    where: (user) => eq(user.username, parsedData.username),
  });

  if (potentialUser) redirect('/login?redirect=1');

  const [payload] = await db
    .insert(users)
    .values({
      username: parsedData.username,
      password: await hash(parsedData.password),
    })
    .returning({ userId: users.id });

  const cookieStore = await cookies();

  const cookieOptions = await Promise.all([
    authClient.signToken('action', payload),
    authClient.signToken('refresh', payload),
  ]);

  cookieOptions.forEach((options) => cookieStore.set(options));

  redirect('/protected');
}

export async function loginAction(formData: FormData) {
  const parsedData = extractFormData(formData, ['username', 'password']);

  const potentialUser = await db.query.users.findFirst({
    where: (user) => eq(user.username, parsedData.username),
    columns: { password: true, id: true },
  });

  if (!potentialUser) redirect('/register?redirect=1');

  const passwordCorrect = await compare(
    parsedData.password,
    potentialUser.password
  );

  if (!passwordCorrect) redirect('/login?err=p');

  const payload = { userId: potentialUser.id };

  const cookieStore = await cookies();

  const cookieOptions = await Promise.all([
    authClient.signToken('action', payload),
    authClient.signToken('refresh', payload),
  ]);

  cookieOptions.forEach((options) => cookieStore.set(options));

  redirect('/protected');
}

export async function logoutAction() {
  const cookieNames = [
    authClient.tokenOptions.action.cookieOptions.name,
    authClient.tokenOptions.refresh.cookieOptions.name,
  ];

  const cookieStore = await cookies();

  cookieNames.forEach((name) => cookieStore.delete(name));

  redirect('/login');
}
