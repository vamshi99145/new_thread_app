

// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   id: {
//     type: String,
//     required: true,
//   },
//   username: {
//     type: String,
//     unique: true,
//     required: true,
//   },
//   name: {
//     type: String,
//     required: true,
//   },
//   image: String,
//   bio: String,
//   threads: [
//     {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Thread",
//     },
//   ],
//   onboarded: {
//     type: Boolean,
//     default: false,
//   },
//   communities: [
//     {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Community",
//     },
//   ],
// });

// const User = mongoose.models.User || mongoose.model("User", userSchema);

// export default User;

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,   
    },
    name: {
      type: String,
      required: true,
    },
    image: String,
    bio: String,

    threads: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Thread",
      },
    ],

    onboarded: {
      type: Boolean,
      default: false,
    },

    communities: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Community",
      },
    ],
  },
  {
    timestamps: true, // createdAt + updatedAt
  }
);

/* -------------------------------------------
   🔥 Added Only Required Indexes (No duplicates)
------------------------------------------- */

// 1. Combined index for OR queries (best for your search use-case)
userSchema.index({ username: 1, name: 1 });

// 2. Text search (only if you want smart search)
userSchema.index({ username: "text", name: "text" });

// 3. For sorting
userSchema.index({ createdAt: -1 });

/* ------------------------------------------- */

const User =
  mongoose.models.User || mongoose.model("User", userSchema);

export default User;
