import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { queryOne } from "../shared/db";
import { ok, notFound, error } from "../shared/response";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const id = event.pathParameters?.id;
    if (!id) return notFound("ID tələb olunur");

    // Support lookup by both UUID id and slug
    const car = await queryOne(
      `SELECT
        c.*,
        u.id as seller_id,
        u.name as seller_name,
        u.phone as seller_phone,
        u.is_dealer,
        u.trust_score,
        u.total_listings,
        u.member_since,
        u.verified,
        COALESCE(
          json_agg(
            json_build_object('id', ci.id, 'url', ci.url, 'alt', ci.alt, 'isPrimary', ci.is_primary)
            ORDER BY ci.is_primary DESC, ci.created_at ASC
          ) FILTER (WHERE ci.id IS NOT NULL), '[]'
        ) as images
      FROM cars c
      LEFT JOIN users u ON c.user_id = u.id
      LEFT JOIN car_images ci ON c.id = ci.car_id
      WHERE (c.id = $1 OR c.slug = $1) AND c.status != 'deleted'
      GROUP BY c.id, u.id`,
      [id]
    );

    if (!car) return notFound("Elan tapılmadı");

    // Increment view count (fire and forget)
    queryOne("UPDATE cars SET views = views + 1 WHERE id = $1", [(car as any).id]).catch(
      () => {}
    );

    return ok(car);
  } catch (err) {
    console.error("getCarById error:", err);
    return error("Elan yüklənərkən xəta baş verdi");
  }
};
