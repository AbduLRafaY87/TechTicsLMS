'use server';
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import type { NextAuthOptions } from 'next-auth';

export const authOptions: NextAuthOptions = {
  // Minimal provider just to enable the session endpoint.
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {},
      authorize() {
        // No user is authenticated here; the session will be null.
        return null;
      },
    }),
  ],
  // Prevent NextAuth from trying to redirect on sign‑in/out.
  pages: {
    signIn: '/',
    signOut: '/',
    error: '/',
  },
  // Optional: disable JWT if you want, keep defaults.
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
