import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { queryOne } from "../shared/db";
import { ok, badRequest, unauthorized, forbidden, notFound, error } from "../shared/response";
import { getAuthUser } from "../shared/auth";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const user = await getAuthUser(event);
    if (!user) return unauthorized();

    const id = event.pathParameters?.id;
    if (!id) return badRequest("ID tələb olunur");

    const car = await queryOne<{ user_id: string }>(
      "SELECT user_id FROM cars WHERE id = $1 AND status != 'deleted'",
      [id]
    );
    if (!car) return notFound("Elan tapılmadı");
    if (car.user_id !== user.sub) return forbidden("Bu elanı redaktə etmək icazəniz yoxdur");

    const body = JSON.parse(event.body ?? "{}");
    const allowedFields = [
      "price", "description", "city", "location", "mileage",
      "color", "features", "status",
    ];

    const updates: string[] = [];
    const params: unknown[] = [];
    let idx = 1;

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        const col = field.replace(/([A-Z])/g, "_$1").toLowerCase();
        updates.push(`${col} = $${idx++}`);
        params.push(body[field]);
      }
    }

    if (updates.length === 0) return badRequest("Dəyişmək üçün heç bir sahə yoxdur");

    updates.push(`updated_at = NOW()`);
    params.push(id);

    const updated = await queryOne(
      `UPDATE cars SET ${updates.join(", ")} WHERE id = $${idx} RETURNING *`,
      params
    );

    return ok(updated);
  } catch (err) {
    console.error("updateCar error:", err);
    return error("Elan yenilənərkən xəta baş verdi");
  }
};
