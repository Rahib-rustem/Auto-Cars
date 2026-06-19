import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { query } from "../shared/db";
import { paginated, error } from "../shared/response";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const q = event.queryStringParameters ?? {};

    const page = Math.max(1, parseInt(q.page ?? "1"));
    const limit = Math.min(50, parseInt(q.limit ?? "20"));
    const offset = (page - 1) * limit;

    const conditions: string[] = ["c.status = 'active'"];
    const params: unknown[] = [];
    let idx = 1;

    if (q.brand) {
      conditions.push(`c.brand = $${idx++}`);
      params.push(q.brand);
    }
    if (q.city) {
      conditions.push(`c.city = $${idx++}`);
      params.push(q.city);
    }
    if (q.fuelType) {
      conditions.push(`c.fuel_type = $${idx++}`);
      params.push(q.fuelType);
    }
    if (q.transmission) {
      conditions.push(`c.transmission = $${idx++}`);
      params.push(q.transmission);
    }
    if (q.priceFrom) {
      conditions.push(`c.price >= $${idx++}`);
      params.push(parseInt(q.priceFrom));
    }
    if (q.priceTo) {
      conditions.push(`c.price <= $${idx++}`);
      params.push(parseInt(q.priceTo));
    }
    if (q.yearFrom) {
      conditions.push(`c.year >= $${idx++}`);
      params.push(parseInt(q.yearFrom));
    }
    if (q.yearTo) {
      conditions.push(`c.year <= $${idx++}`);
      params.push(parseInt(q.yearTo));
    }
    if (q.dealScore) {
      conditions.push(`c.deal_score = $${idx++}`);
      params.push(q.dealScore);
    }
    if (q.search) {
      conditions.push(
        `(c.title ILIKE $${idx} OR c.brand ILIKE $${idx} OR c.model ILIKE $${idx})`
      );
      params.push(`%${q.search}%`);
      idx++;
    }

    const sortMap: Record<string, string> = {
      price_asc: "c.price ASC",
      price_desc: "c.price DESC",
      newest: "c.created_at DESC",
      oldest: "c.created_at ASC",
      mileage_asc: "c.mileage ASC",
    };
    const orderBy = sortMap[q.sortBy ?? "newest"] ?? "c.created_at DESC";

    const where = conditions.join(" AND ");

    const [countResult, cars] = await Promise.all([
      query<{ count: string }>(
        `SELECT COUNT(*) as count FROM cars c WHERE ${where}`,
        params
      ),
      query(
        `SELECT
          c.*,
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
        WHERE ${where}
        GROUP BY c.id, u.id
        ORDER BY c.is_premium DESC, c.is_featured DESC, ${orderBy}
        LIMIT $${idx} OFFSET $${idx + 1}`,
        [...params, limit, offset]
      ),
    ]);

    const total = parseInt(countResult[0]?.count ?? "0");
    return paginated(cars, total, page, limit);
  } catch (err) {
    console.error("getCars error:", err);
    return error("Elanlar yüklənərkən xəta baş verdi");
  }
};
