import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { queryOne } from "../shared/db";
import { ok, unauthorized, badRequest, error } from "../shared/response";
import { getAuthUser } from "../shared/auth";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const authUser = await getAuthUser(event);
    if (!authUser) return unauthorized();

    const body = JSON.parse(event.body ?? "{}");
    const { name, phone, isDealer } = body;

    const updates: string[] = [];
    const params: unknown[] = [];
    let idx = 1;

    if (name !== undefined) { updates.push(`name = $${idx++}`); params.push(name); }
    if (phone !== undefined) { updates.push(`phone = $${idx++}`); params.push(phone); }
    if (isDealer !== undefined) { updates.push(`is_dealer = $${idx++}`); params.push(isDealer); }

    if (updates.length === 0) return badRequest("Dəyişmək üçün heç bir sahə yoxdur");

    updates.push(`updated_at = NOW()`);
    params.push(authUser.sub);

    const user = await queryOne(
      `UPDATE users SET ${updates.join(", ")} WHERE id = $${idx} RETURNING *`,
      params
    );

    return ok(user);
  } catch (err) {
    console.error("updateUserProfile error:", err);
    return error("Profil yenilənərkən xəta baş verdi");
  }
};
