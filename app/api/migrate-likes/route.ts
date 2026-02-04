// app/api/migrate-likes/route.ts
// FORCE UPDATE - bypasses Mongoose validation

import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/mongoose";
import mongoose from "mongoose";

export async function POST() {
  try {
    await connectToDB();

    // Use raw MongoDB update to bypass Mongoose validation
    const db = mongoose.connection.db;
    const threadsCollection = db?.collection('threads');

    // Update ALL documents to have likes as empty array
    const result = await threadsCollection?.updateMany(
      {}, // Match all documents
      [
        {
          $set: {
            likes: {
              $cond: {
                if: { $isArray: "$likes" },
                then: "$likes",
                else: []
              }
            }
          }
        }
      ]
    );

    console.log(`✅ Updated ${result?.modifiedCount} threads`);
    
    return NextResponse.json({ 
      success: true, 
      migratedCount: result?.modifiedCount,
      message: "Now restart your dev server!"
    });
  } catch (error: any) {
    console.error("Migration error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}