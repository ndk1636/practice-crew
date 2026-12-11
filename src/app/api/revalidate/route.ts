import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  const expected = process.env.WP_REVALIDATE_SECRET;

  if (!expected || secret !== expected) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      type?: "post" | "service" | "all";
      slug?: string;
    };

    if (body.type === "service") {
      revalidateTag("wp-services", "max");
    } else if (body.type === "post") {
      revalidateTag("wp-posts", "max");
      if (body.slug) {
        revalidateTag(`wp-post-${body.slug}`, "max");
      }
    } else {
      revalidateTag("wp-services", "max");
      revalidateTag("wp-posts", "max");
    }

    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch {
    return NextResponse.json(
      { message: "Error revalidating" },
      { status: 500 }
    );
  }
}
