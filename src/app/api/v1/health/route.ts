import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "The Colour Galaxy API is running.",
    data: {
      status: "healthy",
      timestamp: new Date().toISOString(),
      location: "Pimpri-Chinchwad, Pune, Maharashtra",
      version: "v1",
    },
  });
}
