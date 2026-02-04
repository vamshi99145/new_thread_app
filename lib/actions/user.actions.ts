"use server";
import { SortOrder } from "mongoose";
import { revalidatePath } from "next/cache";
import Community from "../models/community.model";
import Thread from "../models/thread.model";
import User from "../models/user.model";
import { connectToDB } from "../mongoose";

export async function fetchUser(userId: string) {
  try {
    await connectToDB();

    const user = await User.findOne({ id: userId }).populate({
      path: "communities",
      model: Community,
    });
    return JSON.parse(JSON.stringify(user));
  } catch (error: any) {
    throw new Error(`Failed to fetch user: ${error.message}`);
  }
}

interface Params {
  userId: string;
  username: string;
  name: string;
  bio: string;
  image: string;
  path: string;
}

export async function updateUser({
  userId,
  bio,
  name,
  path,
  username,
  image,
}: Params): Promise<void> {
  try {
   await connectToDB();

    await User.findOneAndUpdate(
      { id: userId },
      {
        username: username.toLowerCase(),
        name,
        bio,
        image,
        onboarded: true,
      },
      { upsert: true }
    );

    if (path === "/profile/edit") {
      revalidatePath(path);
    }
  } catch (error: any) {
    throw new Error(`Failed to create/update user: ${error.message}`);
  }
}

export async function fetchUserPosts(userId: string) {
  try {
   await connectToDB();

    const threads = await User.findOne({ id: userId }).populate({
      path: "threads",
      model: Thread,
      select: "text author community parentId children likes createdAt updatedAt",
      populate: [
        {
          path: "community",
          model: Community,
          select: "name id image _id",
        },
        {
          path: "children",
          model: Thread,
          populate: {
            path: "author",
            model: User,
            select: "name image id",
          },
        },
      ],
    });
    return JSON.parse(JSON.stringify(threads));
  } catch (error) {
    console.error("Error fetching user threads:", error);
    throw error;
  }
}

export async function fetchUsers({
  userId,
  searchString = "",
  pageNumber = 1,
  pageSize = 20,
  sortBy = "desc",
}: {
  userId: string;
  searchString?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: SortOrder;
}) {
  try {
   await connectToDB();

    const skipAmount = (pageNumber - 1) * pageSize;
    const query: Record<string, any> = {
      id: { $ne: userId },
    };

    if (searchString.trim() !== "") {
      const regex = { $regex: searchString, $options: "i" };
      query.$or = [{ username: regex }, { name: regex }];
    }

    const sortOptions = { createdAt: sortBy };

    const users = await User.find(query)
      .sort(sortOptions)
      .skip(skipAmount)
      .limit(pageSize)
      .exec();

    const totalUsersCount = await User.countDocuments(query);
    const isNext = totalUsersCount > skipAmount + users.length;

    return {
      users: JSON.parse(JSON.stringify(users)),
      isNext,
    };
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}

// ✅ FIXED: Query by Clerk user ID (id field), not MongoDB ObjectId (_id)
export async function getActivity(userId: string) {
  try {
    await connectToDB();

    // 1️⃣ Find the user's MongoDB document to get their _id
    const userDoc = await User.findOne({ id: userId }).select("_id");
    if (!userDoc) {
      return []; 
    }

    // 2️⃣ Find threads created by the user using MongoDB _id
    const userThreads = await Thread.find({ author: userDoc._id })
      .populate({
        path: "children",
        populate: {
          path: "author",
          model: User,
          select: "name image id",
        },
      })
      .populate({
        path: "author",
        model: User,
        select: "name image id",
      })
      .sort({ createdAt: -1 });

    // 3️⃣ Collect all reply IDs from user's threads
    const replyIds = userThreads.flatMap((thread) => thread.children);

    if (replyIds.length === 0) {
      // No replies yet, return only user's threads
      return JSON.parse(
        JSON.stringify(
          userThreads.map((thread) => ({
            type: "thread",
            threadId: thread._id,
            text: thread.text,
            author: thread.author,
            createdAt: thread.createdAt,
          }))
        )
      );
    }

    // 4️⃣ Find replies that are not from the user themselves
    const replies = await Thread.find({
      _id: { $in: replyIds },
      author: { $ne: userDoc._id }, 
    })
      .populate({
        path: "author",
        model: User,
        select: "name image id",
      })
      .populate({
        path: "parentId",
        model: Thread,
        select: "text _id author",
        populate: {
          path: "author",
          model: User,
          select: "name id",
        },
      })
      .sort({ createdAt: -1 });

    // 5️⃣ Format and combine activity
    const activity = [
      // Replies from others (show these first as they're more important)
      ...replies.map((reply) => ({
        _id: reply._id,
        type: "comment",
        commentId: reply._id,
        text: reply.text,
        parentThread: reply.parentId,
        author: reply.author,
        createdAt: reply.createdAt,
      })),
    ];

    return JSON.parse(JSON.stringify(activity));
  } catch (error) {
    console.error("Error fetching activity: ", error);
    throw error;
  }
}