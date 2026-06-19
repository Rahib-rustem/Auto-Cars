import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { query, queryOne } from "../shared/db";
import { noContent, badRequest, unauthorized, forbidden, notFound, error } from "../shared/response";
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
    if (car.user_id !== user.sub) return forbidden("Bu elanı silmək icazəniz yoxdur");

    // Soft delete
    await query(
      "UPDATE cars SET status = 'deleted', updated_at = NOW() WHERE id = $1",
      [id]
    );

    // Update user listing count
    await query(
      "UPDATE users SET total_listings = GREATEST(0, total_listings - 1) WHERE id = $1",
      [user.sub]
    );

    return noContent();
  } catch (err) {
    console.error("deleteCar error:", err);
    return error("Elan silinərkən xəta baş verdi");
  }
};
