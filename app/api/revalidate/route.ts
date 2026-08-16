import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");

  if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return new NextResponse(JSON.stringify({ message: "Invalid token" }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  }

  try {
    revalidateTag("posts", { expire: 0 });
    return new NextResponse(
      JSON.stringify({ revalidated: true, now: Date.now() }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  } catch (err) {
    return new NextResponse(
      JSON.stringify({
        message: "Error revalidating",
        error: (err as Error).message,
      }),
      { status: 500, headers: { "content-type": "application/json" } }
    );
  }
}
