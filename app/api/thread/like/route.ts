// app/api/thread/likes/route.ts
import { NextRequest, NextResponse } from "next/server";
import { fetchThreadLikes } from "@/lib/actions/thread.actions";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const threadId = searchParams.get("threadId");

    if (!threadId) {
      return NextResponse.json(
        { error: "Thread ID is required" },
        { status: 400 }
      );
    }

    const likes = await fetchThreadLikes(threadId);

    return NextResponse.json(likes , { status: 200 });
  } catch (error: any) {
    console.error("Error fetching thread likes:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch likes" },
      { status: 500 }
    );
  }
}