import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { queryOne } from "../shared/db";
import { ok, unauthorized, notFound, error } from "../shared/response";
import { getAuthUser } from "../shared/auth";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const authUser = await getAuthUser(event);
    if (!authUser) return unauthorized();

    const user = await queryOne(
      `SELECT
        id, name, email, phone, is_dealer, trust_score,
        total_listings, member_since, verified, created_at
       FROM users WHERE id = $1`,
      [authUser.sub]
    );

    if (!user) {
      // Auto-create user record if first login
      const newUser = await queryOne(
        `INSERT INTO users (id, name, email, is_dealer, trust_score, total_listings, verified)
         VALUES ($1, $2, $3, false, 50, 0, false)
         RETURNING *`,
        [authUser.sub, authUser.name ?? authUser.email, authUser.email]
      );
      return ok(newUser);
    }

    return ok(user);
  } catch (err) {
    console.error("getUserProfile error:", err);
    return error("Profil yüklənərkən xəta baş verdi");
  }
};
