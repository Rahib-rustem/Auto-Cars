import { APIGatewayProxyResult } from "aws-lambda";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
  "Content-Type": "application/json",
};

export function ok<T>(data: T, statusCode = 200): APIGatewayProxyResult {
  return {
    statusCode,
    headers: CORS_HEADERS,
    body: JSON.stringify({ success: true, data }),
  };
}

export function created<T>(data: T): APIGatewayProxyResult {
  return ok(data, 201);
}

export function noContent(): APIGatewayProxyResult {
  return { statusCode: 204, headers: CORS_HEADERS, body: "" };
}

export function paginated<T>(
  data: T[],
  total: number,
  page: number,
  limit: number
): APIGatewayProxyResult {
  return {
    statusCode: 200,
    headers: CORS_HEADERS,
    body: JSON.stringify({
      success: true,
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    }),
  };
}

export function error(
  message: string,
  statusCode = 500
): APIGatewayProxyResult {
  console.error(`[${statusCode}] ${message}`);
  return {
    statusCode,
    headers: CORS_HEADERS,
    body: JSON.stringify({ success: false, error: message }),
  };
}

export function badRequest(message: string): APIGatewayProxyResult {
  return error(message, 400);
}

export function unauthorized(message = "Giriş tələb olunur"): APIGatewayProxyResult {
  return error(message, 401);
}

export function forbidden(message = "İcazəniz yoxdur"): APIGatewayProxyResult {
  return error(message, 403);
}

export function notFound(message = "Tapılmadı"): APIGatewayProxyResult {
  return error(message, 404);
}
