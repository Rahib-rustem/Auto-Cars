import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { query, queryOne } from "../shared/db";
import { created, badRequest, unauthorized, error } from "../shared/response";
import { getAuthUser } from "../shared/auth";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/--+/g, "-")
    .trim();
}

function calcDealScore(price: number, marketPrice: number): string {
  const diff = (marketPrice - price) / marketPrice;
  if (diff >= 0.08) return "good";
  if (diff <= -0.05) return "overpriced";
  return "normal";
}

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const user = await getAuthUser(event);
    if (!user) return unauthorized();

    const body = JSON.parse(event.body ?? "{}");
    const {
      brand, model, year, price, mileage, fuelType, transmission,
      driveType, engineVolume, horsepower, color, condition,
      description, city, phone, features, vin,
    } = body;

    if (!brand || !model || !year || !price || !city || !description) {
      return badRequest("Zəruri sahələr doldurulmayıb");
    }

    // Calculate market price based on average of similar cars
    const marketPriceResult = await queryOne<{ avg_price: string }>(
      `SELECT AVG(price)::int as avg_price
       FROM cars
       WHERE brand = $1 AND model = $2
         AND year BETWEEN $3 - 1 AND $3 + 1
         AND status = 'active'
         AND price > 0`,
      [brand, model, year]
    );

    const marketPrice = marketPriceResult?.avg_price
      ? parseInt(marketPriceResult.avg_price)
      : null;

    const dealScore = marketPrice
      ? calcDealScore(Number(price), marketPrice)
      : "normal";

    const title = `${brand} ${model} ${year}`;
    const baseSlug = slugify(title);
    const slug = `${baseSlug}-${Math.floor(Math.random() * 9000 + 1000)}`;

    const car = await queryOne(
      `INSERT INTO cars (
        slug, title, brand, model, year, price, market_price, deal_score,
        mileage, fuel_type, transmission, drive_type, engine_volume,
        horsepower, color, condition, description, city, location,
        features, vin, user_id, status
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,'active'
      ) RETURNING *`,
      [
        slug, title, brand, model, year, price, marketPrice, dealScore,
        mileage, fuelType, transmission, driveType, engineVolume,
        horsepower ?? null, color, condition, description,
        city, `${city}`, features ?? [], vin ?? null, user.sub,
      ]
    );

    // Update user listing count
    await query(
      "UPDATE users SET total_listings = total_listings + 1 WHERE id = $1",
      [user.sub]
    );

    return created(car);
  } catch (err) {
    console.error("createCar error:", err);
    return error("Elan yaradılarkən xəta baş verdi");
  }
};
