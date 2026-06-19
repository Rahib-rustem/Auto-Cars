import {
  CognitoJwtVerifier,
} from "aws-jwt-verify";
import { APIGatewayProxyEvent } from "aws-lambda";

export interface AuthUser {
  sub: string;
  email: string;
  name?: string;
}

let verifier: ReturnType<typeof CognitoJwtVerifier.create> | null = null;

function getVerifier() {
  if (!verifier) {
    verifier = CognitoJwtVerifier.create({
      userPoolId: process.env.USER_POOL_ID!,
      tokenUse: "id",
      clientId: null, // accept any client
    });
  }
  return verifier;
}

export async function getAuthUser(
  event: APIGatewayProxyEvent
): Promise<AuthUser | null> {
  const header = event.headers?.Authorization ?? event.headers?.authorization;
  if (!header) return null;

  const token = header.startsWith("Bearer ") ? header.slice(7) : header;

  try {
    const payload = await getVerifier().verify(token);
    return {
      sub: payload.sub,
      email: payload.email as string,
      name: payload.name as string | undefined,
    };
  } catch {
    return null;
  }
}

export async function requireAuth(
  event: APIGatewayProxyEvent
): Promise<AuthUser> {
  const user = await getAuthUser(event);
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}
