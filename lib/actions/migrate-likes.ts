// lib/actions/migrate-likes.ts
// Run this ONCE to fix all existing threads in database

"use server";

import { connectToDB } from "../mongoose";
import Thread from "../models/thread.model";

export async function migrateLikesToArray() {
  try {
    await connectToDB();

    // Find all threads where likes is not an array
    const threads = await Thread.find({
      $or: [
        { likes: { $exists: false } },
        { likes: null },
        { likes: { $type: "string" } }
      ]
    });

    console.log(`Found ${threads.length} threads to migrate`);

    // Update each thread to have an empty array for likes
    for (const thread of threads) {
      thread.likes = [];
      await thread.save();
    }

    console.log(`✅ Successfully migrated ${threads.length} threads`);
    
    return { 
      success: true, 
      migratedCount: threads.length 
    };
  } catch (error: any) {
    console.error("Migration error:", error);
    throw new Error(`Migration failed: ${error.message}`);
  }
}