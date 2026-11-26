import { NextResponse } from "next/server";

export interface ApiResponseMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

export function apiSuccess<T>(data: T, message = "Operation completed successfully", meta?: ApiResponseMeta, status = 200) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
      ...(meta ? { meta } : {}),
    },
    { status }
  );
}

export function apiError(message: string, code = "BAD_REQUEST", details?: unknown, status = 400) {
  return NextResponse.json(
    {
      success: false,
      message,
      error: {
        code,
        ...(details ? { details } : {}),
      },
    },
    { status }
  );
}
