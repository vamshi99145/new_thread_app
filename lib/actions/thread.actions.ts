
//D:\vamshi krishna\Projects\threads_app\threads_app-master\lib\actions\thread.actions.ts
"use server";
import { revalidatePath } from "next/cache";
import { connectToDB } from "../mongoose";
import Thread from "../models/thread.model";
import User from "../models/user.model";
import Community from "../models/community.model";
import mongoose from "mongoose";
import { auth } from "@clerk/nextjs/server";
import { currentUser } from "@clerk/nextjs/server";


// export async function fetchPosts(pageNumber = 1, pageSize = 20) {
//   await connectToDB();

//   const skipAmount = (pageNumber - 1) * pageSize;

//   // Fetch posts that have no parent (top-level threads)
//   const postsQuery = Thread.find({ parentId: { $in: [null, undefined] } })
//     .sort({ createdAt: "desc" })
//     .skip(skipAmount)
//     .limit(pageSize)
//     .populate({
//       path: "author",
//       model: User,
//       select: "name image id", // ✅ CRITICAL: Must include 'id' field (Clerk user ID)
//     })
//     .populate({
//       path: "community",
//       model: Community,
//       select: "name image id _id",
//     })
//     .populate({
//       path: "children",
//       populate: {
//         path: "author",
//         model: User,
//         select: "name image id", // ✅ Also for children authors
//       },
//     });

//   // const totalPostsCount = await Thread.countDocuments({
//   //   parentId: { $in: [null, undefined] },
//   // });

//   // const posts = await postsQuery.exec();

// // “I parallelized pagination queries using Promise.all to reduce response latency.”
//   const [posts, totalPostsCount] = await Promise.all([
//   postsQuery.lean().exec(),
//   Thread.countDocuments({ parentId: { $in: [null, undefined] } }),
// ]);


//   const isNext = totalPostsCount > skipAmount + posts.length;

//   return { 
//     posts: JSON.parse(JSON.stringify(posts)), 
//     isNext 
//   };
// }





export async function fetchPosts({
  pageSize = 20,
  lastCreatedAt = null,
}: {
  pageSize?: number;
  lastCreatedAt?: string | null;
}) {
  await connectToDB();

  // Base query: only top-level threads
  const query: any = {
    parentId: { $in: [null, undefined] },
  };

  // Cursor pagination condition
  if (lastCreatedAt) {
    query.createdAt = { $lt: new Date(lastCreatedAt) };
  }

  // Fetch one extra record to detect next page
  const posts = await Thread.find(query)
    .sort({ createdAt: -1 })
    .limit(pageSize + 1)
    .populate({
      path: "author",
      model: User,
      select: "id name image",
    })
    .populate({
      path: "community",
      model: Community,
      select: "id name image",
    })
    .lean();

  // Check if next page exists
  const hasNextPage = posts.length > pageSize;

  // Remove extra item
  if (hasNextPage) {
    posts.pop();
  }

  // Next cursor
  const nextCursor =
    posts.length > 0 ? posts[posts.length - 1].createdAt : null;

  return {
    posts: JSON.parse(JSON.stringify(posts)),
    hasNextPage,
    nextCursor,
  };
}


export async function toggleLikeComment(commentId: string, path: string) {
  try {
    await connectToDB();

    const user = await currentUser();
    if (!user) throw new Error("Unauthorized");

    const comment = await Thread.findById(commentId);
    if (!comment) throw new Error("Comment not found");

    // ✅ Ensure this is a comment
    if (!comment.parentId) {
      throw new Error("This is not a comment");
    }

    if (!comment.likes) {
      comment.likes = [];
    }

    const userId = user.id;
    const index = comment.likes.indexOf(userId);

    if (index > -1) {
      comment.likes.splice(index, 1); // unlike
    } else {
      comment.likes.push(userId); // like
    }

    await comment.save();
    revalidatePath(path);

    return {
      success: true,
      likesCount: comment.likes.length,
      isLiked: index === -1
    };
  } catch (error: any) {
    console.error("Toggle comment like error:", error);
    throw new Error(error.message);
  }
}


export async function fetchCommentLikes(commentId: string) {
  try {
    await connectToDB();

    const comment = await Thread.findById(commentId).lean();
    if (!comment || !comment.parentId) return [];

    if (!comment.likes || comment.likes.length === 0) {
      return [];
    }

    const users = await User.find({
      id: { $in: comment.likes } // Clerk user IDs
    })
      .select("_id id name username image")
      .lean();

    return JSON.parse(JSON.stringify(users));
  } catch (error) {
    console.error("fetchCommentLikes error:", error);
    return [];
  }
}

export async function fetchCommentLikeCount(commentId: string) {
  try {
    await connectToDB();

    const comment = await Thread.findById(commentId)
      .select("likes parentId")
      .lean();

    if (!comment || !comment.parentId) return 0;

    return comment.likes?.length || 0;
  } catch (error) {
    console.error("fetchCommentLikeCount error:", error);
    return 0;
  }
}



// Also update fetchThreadById to include author.id
export async function fetchThreadById(threadId: string) {
  await connectToDB();

  try {
    const thread = await Thread.findById(threadId)
      .populate({
        path: "author",
        model: User,
        select: "_id id name image", 
      })
      .populate({
        path: "community",
        model: Community,
        select: "_id id name image",
      })
      .populate({
        path: "children",
        populate: [
          {
            path: "author",
            model: User,
            select: "_id id name image", // ✅ Include both _id and id
          },
          {
            path: "children",
            model: Thread,
            populate: {
              path: "author",
              model: User,
              select: "_id id name image", // ✅ Include both _id and id
            },
          },
        ],
      })
      .exec();

    return JSON.parse(JSON.stringify(thread));
  } catch (err) {
    console.error("Error while fetching thread:", err);
    throw new Error("Unable to fetch thread");
  }
}


interface Params {
  text: string,
  author: string,
  communityId: string | null,
  path: string,
}


export async function createThread({ text, author, communityId, path }: Params
) {
  try {
  await connectToDB();

    const communityIdObject = await Community.findOne(
      { id: communityId },
      { _id: 1 }
    );

    const createdThread = await Thread.create({
      text,
      author,
      community: communityIdObject, // Assign communityId if provided, or leave it null for personal account
    });

    // Update User model
    await User.findByIdAndUpdate(author, {
      $push: { threads: createdThread._id },
    });

    if (communityIdObject) {
      // Update Community model
      await Community.findByIdAndUpdate(communityIdObject, {
      $push: { threads: createdThread._id },
      });
    }

    revalidatePath(path);

  } catch (error: any) {
    throw new Error(`Failed to create thread: ${error.message}`);
  }
}

// async function fetchAllChildThreads(threadId: string): Promise<any[]> {
//   const childThreads = await Thread.find({ parentId: threadId });

//   const descendantThreads = [];
//   for (const childThread of childThreads) {
//     const descendants = await fetchAllChildThreads(childThread._id);
//     descendantThreads.push(childThread, ...descendants);
//   }

//   return descendantThreads;
// }


async function fetchAllChildThreads(
  threadId: string,
  depth = 0,
  maxDepth = 5
): Promise<any[]> {
  if (depth > maxDepth) return [];

  const childThreads = await Thread.find(
    { parentId: threadId },
    { _id: 1, author: 1, community: 1 }
  ).lean();

  let descendants: any[] = [];

  for (const child of childThreads) {
    const children = await fetchAllChildThreads(
      child._id.toString(),
      depth + 1,
      maxDepth
    );
    descendants.push(child, ...children);
  }

  return descendants;
}



export async function deleteThread(id: string, path: string): Promise<void> {
  try {
     await connectToDB();

    // Find the thread to be deleted (the main thread)
    const mainThread = await Thread.findById(id).populate("author community");

    if (!mainThread) {
      throw new Error("Thread not found");
    }

    // Fetch all child threads and their descendants recursively
    const descendantThreads = await fetchAllChildThreads(id);

    // Get all descendant thread IDs including the main thread ID and child thread IDs
    const descendantThreadIds = [
      id,
      ...descendantThreads.map((thread) => thread._id),
    ];

    // Extract the authorIds and communityIds to update User and Community models respectively
    const uniqueAuthorIds = new Set(
      [
        ...descendantThreads.map((thread) => thread.author?._id?.toString()), // Use optional chaining to handle possible undefined values
        mainThread.author?._id?.toString(),
      ].filter((id) => id !== undefined)
    );

    const uniqueCommunityIds = new Set(
      [
        ...descendantThreads.map((thread) => thread.community?._id?.toString()), // Use optional chaining to handle possible undefined values
        mainThread.community?._id?.toString(),
      ].filter((id) => id !== undefined)
    );

    // Recursively delete child threads and their descendants
    await Thread.deleteMany({ _id: { $in: descendantThreadIds } });

    // Update User model
    await User.updateMany(
      { _id: { $in: Array.from(uniqueAuthorIds) } },
      { $pull: { threads: { $in: descendantThreadIds } } }
    );

    // Update Community model
    await Community.updateMany(
      { _id: { $in: Array.from(uniqueCommunityIds) } },
      { $pull: { threads: { $in: descendantThreadIds } } }
    );

    revalidatePath(path);
  } catch (error: any) {
    throw new Error(`Failed to delete thread: ${error.message}`);
  }
}
export async function createComment({
  parentId,
  userId,
  text,
  path
}: {
  parentId: string;
  userId: string;
  text: string;
  path: string;
}) {
  try {
    await connectToDB();

    // 1️⃣ Create the comment thread
    const commentThread = await Thread.create({
      text,
      author: userId,
      parentId
    });

    // 2️⃣ Push new comment ID into parent's children list
    await Thread.findByIdAndUpdate(parentId, {
      $push: { children: commentThread._id }
    });

    revalidatePath(path);

    return JSON.parse(JSON.stringify(commentThread));
  } catch (err: any) {
    throw new Error(`Failed to create comment: ${err.message}`);
  }
}


export async function addCommentToThread(
  threadId: string,
  commentText: string,
  userId: string,
  path: string
) {
  await connectToDB();

  try {
    // Find the original thread by its ID
    const originalThread = await Thread.findById(threadId);

    if (!originalThread) {
      throw new Error("Thread not found");
    }

    // Create the new comment thread
    const commentThread = new Thread({
      text: commentText,
      author: userId,
      parentId: threadId, // Set the parentId to the original thread's ID
    });

    // Save the comment thread to the database
    const savedCommentThread = await commentThread.save();

    // Add the comment thread's ID to the original thread's children array
    originalThread.children.push(savedCommentThread._id);

    // Save the updated original thread to the database
    await originalThread.save();

    revalidatePath(path);
  } catch (err) {
    console.error("Error while adding comment:", err);
    throw new Error("Unable to add comment");
  }
}


export async function toggleLikeThread(threadId: string, path: string) {
  try {
    await connectToDB();
    
    const user = await currentUser();
    if (!user) throw new Error("Unauthorized");

    const thread = await Thread.findById(threadId);
    if (!thread) throw new Error("Thread not found");

    const userId = user.id;
    
    // ✅ Initialize likes array if it doesn't exist
    if (!thread.likes) {
      thread.likes = [];
    }
    
    const index = thread.likes.indexOf(userId);

    if (index > -1) {
      // Unlike: Remove user from likes array
      thread.likes.splice(index, 1);
    } else {
      // Like: Add user to likes array
      thread.likes.push(userId);
    }

    await thread.save();
    revalidatePath(path);
    
    return { success: true };
  } catch (error: any) {
    console.error("Toggle like error:", error);
    throw new Error(`Failed to toggle like: ${error.message}`);
  }
}


export async function fetchThreads(pageNumber = 1, pageSize = 20) {
  try {
    await connectToDB();
    const skipAmount = (pageNumber - 1) * pageSize;

    // Fetch threads that are not comments (parentId is null)
    const threads = await Thread.find({ parentId: { $in: [null, undefined] } })
      .sort({ createdAt: "desc" })
      .skip(skipAmount)
      .limit(pageSize)
      .populate({
        path: "author",
        model: User,
        select: "id name image",
      })
      .populate({
        path: "community",
        model: Community,
        select: "id name image",
      })
      .populate({
        path: "children",
        model: Thread,
        populate: {
          path: "author",
          model: User,
          select: "id name image _id",
        },
      })
      .exec();

    const totalThreadsCount = await Thread.countDocuments({
      parentId: { $in: [null, undefined] },
    });

    const isNext = totalThreadsCount > skipAmount + threads.length;

    return {
      threads: JSON.parse(JSON.stringify(threads)),
      isNext,
    };
  } catch (error) {
    console.error("Error fetching threads:", error);
    throw error;
  }
}


export async function deleteComment(commentId: string){
   try{
    await connectToDB();

    await Thread.findByIdAndDelete(commentId);

    await Thread.updateMany({
      children : commentId
    },
      {$pull : {children: commentId}}
  )
      return {success: true};
   }
   catch(error){
    console.error("Delete comment error", error);
    throw error;
   }

}

// In thread.actions.ts - Replace your fetchThreadLikes function with this:


export async function fetchThreadLikes(threadId: string) {
  try {
    await connectToDB();

    if (!threadId) return [];

    const thread = await Thread.findById(threadId).lean();
    
    if (!thread || !thread.likes || thread.likes.length === 0) {
      return [];
    }

    // thread.likes contains Clerk user IDs (strings)
    // We need to find the corresponding User documents
    const users = await User.find({
      id: { $in: thread.likes } // Match Clerk IDs
    })
    .select("_id id name username image")
    .lean();

    // Return plain JSON array
    return JSON.parse(JSON.stringify(users));
  } catch (error) {
    console.error("fetchThreadLikes error:", error);
    return [];
  }
}