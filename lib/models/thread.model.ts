  import mongoose from "mongoose";

  const ThreadSchema = new mongoose.Schema(
    {
      text: {
        type: String,
        required: true,
      },
      author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      community: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Community",
      },
      parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Thread",
        default: null,
      },
      children: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Thread",
        },
      ],
      likes: {
        type: [String], 
        //  ref: "User"
      }
    },
    { timestamps: true }
  );

//💬 Interview-ready explanation
// “I optimized thread and comment fetching by adding MongoDB compound and single-field indexes at the schema level.
// Since most queries filter on parentId and sort by createdAt, I added a compound index to avoid full collection scans and in-memory sorting.
// I also indexed author, community, and likes fields because they are frequently used in lookups and $in queries for likes.”

ThreadSchema.index({ parentId: 1, createdAt: -1 });
ThreadSchema.index({ author: 1 });
ThreadSchema.index({ community: 1 });
ThreadSchema.index({ likes: 1 });


  const Thread = mongoose.models.Thread || mongoose.model("Thread", ThreadSchema);

  export default Thread;