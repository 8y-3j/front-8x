import { NextResponse } from "next/server";
import { lookup } from "ip-location-api";

export async function POST(req: Request) {
  const ip1 = req.headers.get("x-forwarded-for");
  const ip2 = req.headers.get("x-real-ip");

  return NextResponse.json(
    {
      ip1,
      ip2,
    },
    { status: 200 }
  );
}
