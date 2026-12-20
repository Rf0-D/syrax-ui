import { NextRequest, NextResponse } from "next/server";

const items = Array.from({ length: 3 }, (_, index) => ({
  id: index + 1,
  label: `API item ${index + 1}`,
}));

export function GET(request: NextRequest) {
  if (
    request.nextUrl.searchParams.get("private") === "true" &&
    request.headers.get("authorization") !== "Bearer fixture-token"
  ) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  const page = Number(request.nextUrl.searchParams.get("page") ?? 1);
  const pageSize = Number(request.nextUrl.searchParams.get("page_size") ?? 2);
  const start = (page - 1) * pageSize;

  return NextResponse.json({
    results: items.slice(start, start + pageSize),
    count: items.length,
  });
}
