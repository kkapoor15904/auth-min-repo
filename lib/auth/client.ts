import { catchErrors, getSeconds } from '@kkapoor/utils';
import * as Jose from 'jose';
import { cookies } from 'next/headers';
import 'server-only';

export const REFRESH_TOKEN_SECRET = 't9q3746rcgqen9g7fr6cgq497t6ngc9eruyf9q';

const tokenOptions = {
  action: {
    secret: '9asd8fna98e7ty0sd98fghcs8rd7gy08sdfg7',
    cookieOptions: {
      name: 'session:at',
      maxAge: getSeconds({ minutes: 15 }),
    },
  },
  refresh: {
    secret: 't9q3746rcgqen9g7fr6cgq497t6ngc9eruyf9q',
    cookieOptions: {
      name: 'session:rt',
      maxAge: getSeconds({ days: 1 }),
    },
  },
};

const constantCookieOptions = {
  path: '/',
  sameSite: 'lax' as const,
  httpOnly: true,
  secure: true,
};

export function createAuthClient<TPayload extends Jose.JWTPayload>() {
  type TokenType = keyof typeof tokenOptions;

  async function signToken(type: TokenType, payload: TPayload) {
    const opts = tokenOptions[type];
    const exp = Date.now() + opts.cookieOptions.maxAge * 1000;

    const jwt = await new Jose.SignJWT(payload)
      .setExpirationTime(exp)
      .setProtectedHeader({ alg: 'HS256' })
      .setSubject(type)
      .sign(new TextEncoder().encode(opts.secret));

    return {
      ...opts.cookieOptions,
      ...constantCookieOptions,
      value: jwt,
    };
  }

  async function verifyToken(type: TokenType, jwt?: string) {
    if (!jwt) throw new Error('JWT is undefined');

    const [error, result] = await catchErrors(
      Jose.jwtVerify<TPayload>(
        jwt,
        new TextEncoder().encode(tokenOptions[type].secret)
      ),
      [
        Jose.errors.JWTInvalid,
        Jose.errors.JWTExpired,
        Jose.errors.JWTClaimValidationFailed,
      ]
    );

    if (error) throw error;

    return result.payload;
  }

  async function getSession() {
    const cookieStore = await cookies();

    const [error, result] = await catchErrors(
      verifyToken(
        'action',
        cookieStore.get(tokenOptions.action.cookieOptions.name)?.value
      )
    );

    if (error) return null;

    return result;
  }

  return {
    signToken,
    verifyToken,
    getSession,
    tokenOptions,
  };
}

type AppJwtPayload = { userId: number };

const authClient = createAuthClient<AppJwtPayload>();

export default authClient;
