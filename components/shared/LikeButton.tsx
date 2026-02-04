// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { toggleLikeThread } from "@/lib/actions/thread.actions";
// import LikesModal from "./LikesModal";

// interface Props {
//   threadId: string;
//   isLiked: boolean;
//   likeCount: number;
//   path: string;
//   isComment?: boolean;
// }

// export default function LikeButton({
//   threadId,
//   isLiked,
//   likeCount,
//   path,
//   isComment,
// }: Props) {
//   const [liked, setLiked] = useState(isLiked);
//   const [count, setCount] = useState(likeCount);
//   const [loading, setLoading] = useState(false);
//   const [showLikes, setShowLikes] = useState(false);
//   const [likedUsers, setLikedUsers] = useState<any[]>([]);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [fetchingLikes, setFetchingLikes] = useState(false);

//   const handleLike = async () => {
//     if (loading) return;

//     setLoading(true);
//     const prevLiked = liked;
//     const prevCount = count;

//     const newLiked = !liked;
//     setLiked(newLiked);
//     setCount(newLiked ? prevCount + 1 : prevCount - 1);

//     // Trigger animation
//     if (newLiked) {
//       setIsAnimating(true);
//       setTimeout(() => setIsAnimating(false), 600);
//     }

//     try {
//       await toggleLikeThread(threadId, path);
//     } catch (error) {
//       console.error("Like error:", error);
//       setLiked(prevLiked);
//       setCount(prevCount);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleShowLikes = async () => {
//     if (fetchingLikes) return;

//     try {
//       setFetchingLikes(true);
//       const res = await fetch(`/api/thread/like?threadId=${threadId}`);
      
//       if (!res.ok) {
//         throw new Error("Failed to fetch likes");
//       }

//       const data = await res.json();
      
//       // ✅ Ensure data is an array
//       const users = Array.isArray(data) ? data : [];
      
//       console.log("Fetched likes:", users);
//       setLikedUsers(users);
//       setShowLikes(true);
//     } catch (err) {
//       console.error("Error fetching likes:", err);
//       alert("Failed to load likes. Please try again.");
//     } finally {
//       setFetchingLikes(false);
//     }
//   };

//   return (
//     <div className="flex items-center gap-2">
//       {/* ❤️ LIKE BUTTON */}
//       <button
//         onClick={handleLike}
//         disabled={loading}
//         className="group/like relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-dark-3/50 transition-all duration-300 active:scale-95 disabled:opacity-50"
//       >
//         {/* Animated background pulse when liked */}
//         {liked && (
//           <>
//             <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-xl animate-pulse" />
//             {isAnimating && (
//               <div className="absolute inset-0 bg-gradient-to-r from-red-500/40 to-pink-500/40 rounded-xl animate-ping" />
//             )}
//           </>
//         )}

//         {/* Heart icon */}
//         <div className="relative">
//           {liked ? (
//             <svg
//               width="24"
//               height="24"
//               viewBox="0 0 24 24"
//               fill="none"
//               className={`transition-transform duration-300 ${
//                 isAnimating ? "scale-125" : "scale-100"
//               }`}
//             >
//               <path
//                 d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
//                 fill="url(#heartGradient)"
//                 className="drop-shadow-lg"
//               />
//               <defs>
//                 <linearGradient
//                   id="heartGradient"
//                   x1="12"
//                   y1="3.5"
//                   x2="12"
//                   y2="21.23"
//                   gradientUnits="userSpaceOnUse"
//                 >
//                   <stop stopColor="#FF4D6D" />
//                   <stop offset="1" stopColor="#FF006E" />
//                 </linearGradient>
//               </defs>
//             </svg>
//           ) : (
//             <svg
//               width="24"
//               height="24"
//               viewBox="0 0 24 24"
//               fill="none"
//               className="group-hover/like:scale-110 transition-transform duration-200"
//             >
//               <path
//                 d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="text-gray-1 group-hover/like:text-red-400 transition-colors duration-200"
//               />
//             </svg>
//           )}

//           {/* Particle effects when liked */}
//           {isAnimating && (
//             <>
//               <div className="absolute -top-2 -right-2 w-2 h-2 bg-red-400 rounded-full animate-ping" />
//               <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-pink-400 rounded-full animate-ping animation-delay-150" />
//               <div className="absolute -top-2 -left-2 w-1.5 h-1.5 bg-red-300 rounded-full animate-ping animation-delay-300" />
//             </>
//           )}
//         </div>

//         {/* Like count */}
//         {!isComment && count > 0 && (
//           <span
//             className={`relative z-10 text-sm font-semibold transition-all duration-200 ${
//               liked
//                 ? "text-red-400"
//                 : "text-gray-1 group-hover/like:text-light-1"
//             }`}
//           >
//             {count}
//           </span>
//         )}
//       </button>

//       {/* 👁️ VIEW LIKES BUTTON (THREAD ONLY) */}
//       {!isComment && count > 0 && (
//         <button
//           onClick={handleShowLikes}
//           disabled={fetchingLikes}
//           className="text-xs text-gray-1 hover:text-primary-500 transition-colors duration-200 hover:underline underline-offset-2 font-medium disabled:opacity-50"
//         >
//           {fetchingLikes ? "Loading..." : "View"}
//         </button>
//       )}

//       {/* ❤️ MODAL */}
//       {showLikes && !isComment && (
//         <LikesModal users={likedUsers} onClose={() => setShowLikes(false)} />
//       )}

//       <style jsx>{`
//         @keyframes ping {
//           75%,
//           100% {
//             transform: scale(2);
//             opacity: 0;
//           }
//         }

//         .animate-ping {
//           animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
//         }

//         .animation-delay-150 {
//           animation-delay: 150ms;
//         }

//         .animation-delay-300 {
//           animation-delay: 300ms;
//         }
//       `}</style>
//     </div>
//   );
// }





"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toggleLikeThread } from "@/lib/actions/thread.actions";
import LikesModal from "./LikesModal";

interface Props {
  threadId: string;
  isLiked: boolean;
  likeCount: number;
  path: string;
  isComment?: boolean;
}

export default function LikeButton({
  threadId,
  isLiked,
  likeCount,
  path,
  isComment,
}: Props) {
  const router = useRouter(); // ✅ ADDED

  const [liked, setLiked] = useState(isLiked);
  const [count, setCount] = useState(likeCount);
  const [loading, setLoading] = useState(false);
  const [showLikes, setShowLikes] = useState(false);
  const [likedUsers, setLikedUsers] = useState<any[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [fetchingLikes, setFetchingLikes] = useState(false);

  const handleLike = async () => {
    if (loading) return;

    setLoading(true);

    const prevLiked = liked;
    const prevCount = count;

    const newLiked = !liked;
    setLiked(newLiked);
    setCount(newLiked ? prevCount + 1 : prevCount - 1);

    if (newLiked) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 600);
    }

    try {
      await toggleLikeThread(threadId, path);
      router.refresh(); // ✅ IMPORTANT
    } catch (error) {
      console.error("Like error:", error);
      setLiked(prevLiked);
      setCount(prevCount);
    } finally {
      setLoading(false);
    }
  };

  const handleShowLikes = async () => {
    if (fetchingLikes) return;

    try {
      setFetchingLikes(true);
      const res = await fetch(`/api/thread/like?threadId=${threadId}`);

      if (!res.ok) throw new Error("Failed to fetch likes");

      const data = await res.json();
      setLikedUsers(Array.isArray(data) ? data : []);
      setShowLikes(true);
    } catch (err) {
      console.error("Error fetching likes:", err);
      alert("Failed to load likes. Please try again.");
    } finally {
      setFetchingLikes(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {/* ❤️ LIKE BUTTON */}
      <button
        onClick={handleLike}
        disabled={loading}
        className="group/like relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-dark-3/50 transition-all duration-300 active:scale-95 disabled:opacity-50"
      >
        {liked && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-xl animate-pulse" />
            {isAnimating && (
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/40 to-pink-500/40 rounded-xl animate-ping" />
            )}
          </>
        )}

        <div className="relative">
          {liked ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className={`transition-transform duration-300 ${
                isAnimating ? "scale-125" : "scale-100"
              }`}
            >
              <path
                d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                fill="url(#heartGradient)"
                className="drop-shadow-lg"
              />
              <defs>
                <linearGradient
                  id="heartGradient"
                  x1="12"
                  y1="3.5"
                  x2="12"
                  y2="21.23"
                >
                  <stop stopColor="#FF4D6D" />
                  <stop offset="1" stopColor="#FF006E" />
                </linearGradient>
              </defs>
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="group-hover/like:scale-110 transition-transform duration-200"
            >
              <path
                d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-gray-1 group-hover/like:text-red-400"
              />
            </svg>
          )}
        </div>

        {!isComment && count > 0 && (
          <span
            className={`relative z-10 text-sm font-semibold ${
              liked ? "text-red-400" : "text-gray-1"
            }`}
          >
            {count}
          </span>
        )}
      </button>

      {!isComment && count > 0 && (
        <button
          onClick={handleShowLikes}
          disabled={fetchingLikes}
          className="text-xs text-gray-1 hover:text-primary-500 hover:underline"
        >
          {fetchingLikes ? "Loading..." : "View"}
        </button>
      )}

      {showLikes && !isComment && (
        <LikesModal users={likedUsers} onClose={() => setShowLikes(false)} />
      )}
    </div>
  );
}
