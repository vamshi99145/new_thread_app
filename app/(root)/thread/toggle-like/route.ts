import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/mongoose";
import Thread from "@/lib/models/thread.model";
import mongoose from "mongoose";

export async function POST(req: Request) {
  try {
    const { threadId, userId } = await req.json();

    if (!threadId || !userId) {
      return NextResponse.json(
        { error: "Missing threadId or userId" },
        { status: 400 }
      );
    }

    await connectToDB();

    const thread = await Thread.findById(threadId);
    if (!thread) {
      return NextResponse.json(
        { error: "Thread not found" },
        { status: 404 }
      );
    }

    const userObjectId = new mongoose.Types.ObjectId(userId);

    const hasLiked = thread.likes.some(
      (id: mongoose.Types.ObjectId) => id.toString() === userObjectId.toString()
    );

    if (hasLiked) {
      // UNLIKE
      thread.likes = thread.likes.filter(
        (id: mongoose.Types.ObjectId) =>
          id.toString() !== userObjectId.toString()
      );
    } else {
      // LIKE
      thread.likes.push(userObjectId);
    }

    await thread.save();

    return NextResponse.json({
      liked: !hasLiked,
      count: thread.likes.length,
    });
  } catch (error) {
    console.error("Toggle like error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
