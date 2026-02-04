// // components/shared/RepliesTab.tsx
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { formatDateString } from "@/lib/utils";

// interface Reply {
//   _id: string;
//   text: string;
//   author: {
//     id: string;
//     name: string;
//     image: string;
//   };
//   parentThread: {
//     _id: string;
//     text: string;
//     author: {
//       name: string;
//       id: string;
//     };
//   };
//   createdAt: string;
// }

// interface Props {
//   replies: Reply[];
//   currentUserId: string;
// }

// export default function RepliesTab({ replies, currentUserId }: Props) {
//   if (!replies || replies.length === 0) {
//     return (
//       <div className="flex flex-col items-center justify-center py-20 px-4">
//         <div className="relative mb-6">
//           <div className="w-24 h-24 rounded-full bg-gradient-to-br from-dark-3 to-dark-2 flex items-center justify-center">
//             <svg
//               width="48"
//               height="48"
//               viewBox="0 0 24 24"
//               fill="none"
//               className="text-gray-1"
//             >
//               <path
//                 d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </div>
//           <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-full blur-xl" />
//         </div>
//         <h3 className="text-heading3-bold text-light-1 mb-2">No replies yet</h3>
//         <p className="text-small-regular text-gray-1 text-center max-w-sm">
//           When someone replies to your threads, you'll see them here
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col gap-4 mt-6">
//       {replies.map((reply, index) => (
//         <article
//           key={reply._id}
//           className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-5 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/5"
//           style={{
//             animation: `slideIn 0.3s ease-out ${index * 0.05}s both`,
//           }}
//         >
//           {/* Gradient overlay on hover */}
//           <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />

//           <div className="relative flex gap-4">
//             {/* Author Avatar */}
//             <Link href={`/profile/${reply.author.id}`} className="shrink-0">
//               <div className="relative group/avatar">
//                 <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-sm opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300" />
//                 <div className="relative h-12 w-12 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[2px] transition-transform duration-300 group-hover/avatar:scale-110">
//                   <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
//                     <Image
//                       src={reply.author.image}
//                       alt={reply.author.name}
//                       fill
//                       className="rounded-full object-cover"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </Link>

//             {/* Content */}
//             <div className="flex-1 min-w-0">
//               {/* Header */}
//               <div className="flex items-start justify-between gap-2 mb-3">
//                 <div className="flex-1 min-w-0">
//                   <Link
//                     href={`/profile/${reply.author.id}`}
//                     className="hover:underline"
//                   >
//                     <h4 className="text-base-semibold text-light-1 truncate">
//                       {reply.author.name}
//                     </h4>
//                   </Link>
//                   <p className="text-subtle-medium text-gray-1">
//                     {formatDateString(reply.createdAt)}
//                   </p>
//                 </div>

//                 {/* Reply Badge */}
//                 <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-500/10 border border-primary-500/20">
//                   <svg
//                     width="14"
//                     height="14"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     className="text-primary-500"
//                   >
//                     <path
//                       d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                   <span className="text-xs font-semibold text-primary-500">
//                     Reply
//                   </span>
//                 </div>
//               </div>

//               {/* Reply Text */}
//               <p className="text-small-regular text-light-2 mb-4 leading-relaxed">
//                 {reply.text}
//               </p>

//               {/* Original Thread Context */}
//               {reply.parentThread && (
//                 <div className="relative pl-4 border-l-2 border-dark-4 hover:border-primary-500/50 transition-colors">
//                   <Link
//                     href={`/thread/${reply.parentThread._id}`}
//                     className="block group/thread"
//                   >
//                     <div className="flex items-start gap-2 mb-2">
//                       <span className="text-subtle-medium text-gray-1">
//                         Replying to
//                       </span>
//                       <span className="text-subtle-medium text-primary-500 group-hover/thread:underline">
//                         @{reply.parentThread.author?.name || "Unknown"}
//                       </span>
//                     </div>
//                     <p className="text-small-regular text-gray-1 line-clamp-2 group-hover/thread:text-light-2 transition-colors">
//                       {reply.parentThread.text}
//                     </p>
//                   </Link>
//                 </div>
//               )}

//               {/* Actions */}
//               <div className="flex items-center gap-4 mt-4">
//                 <Link
//                   href={`/thread/${reply.parentThread?._id || reply._id}`}
//                   className="group/action flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-dark-3/50 transition-all duration-200"
//                 >
//                   <svg
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     className="text-gray-1 group-hover/action:text-primary-500 transition-colors"
//                   >
//                     <path
//                       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                     <circle
//                       cx="12"
//                       cy="12"
//                       r="3"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                   <span className="text-subtle-medium text-gray-1 group-hover/action:text-primary-500 transition-colors">
//                     View thread
//                   </span>
//                 </Link>
//               </div>
//             </div>
//           </div>

//           {/* Bottom glow */}
//           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//         </article>
//       ))}

//       <style jsx>{`
//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>
//     </div>
//   );
// }








// components/shared/RepliesTab.tsx
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { formatDateString } from "@/lib/utils";

interface Reply {
  _id: string;
  text: string;
  author: {
    id: string;
    name: string;
    image: string;
  };
  parentThread: {
    _id: string;
    text: string;
    author: {
      name: string;
      id: string;
    };
  };
  createdAt: string;
}

interface Props {
  replies: Reply[];
  currentUserId: string;
}

export default function RepliesTab({ replies }: Props) {
  const router = useRouter();

  if (!replies || replies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-dark-3 to-dark-2 flex items-center justify-center">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              className="text-gray-1"
            >
              <path
                d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-full blur-xl" />
        </div>

        <h3 className="text-heading3-bold text-light-1 mb-2">
          No replies yet
        </h3>
        <p className="text-small-regular text-gray-1 text-center max-w-sm">
          When someone replies to your threads, you'll see them here
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 mt-6">
      {replies.map((reply, index) => (
        <article
          key={reply._id}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-5 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/5"
          style={{
            animation: `slideIn 0.3s ease-out ${index * 0.05}s both`,
          }}
        >
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />

          <div className="relative flex gap-4">
            {/* Author avatar */}
            <button
              onClick={() => router.push(`/profile/${reply.author.id}`)}
              className="shrink-0 text-left"
            >
              <div className="relative group/avatar">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-sm opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300" />
                <div className="relative h-12 w-12 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[2px] transition-transform duration-300 group-hover/avatar:scale-110">
                  <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
                    <Image
                      src={reply.author.image}
                      alt={reply.author.name}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex-1 min-w-0">
                  <button
                    onClick={() => router.push(`/profile/${reply.author.id}`)}
                    className="hover:underline text-left"
                  >
                    <h4 className="text-base-semibold text-light-1 truncate">
                      {reply.author.name}
                    </h4>
                  </button>
                  <p className="text-subtle-medium text-gray-1">
                    {formatDateString(reply.createdAt)}
                  </p>
                </div>

                {/* Reply badge */}
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-500/10 border border-primary-500/20">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-primary-500"
                  >
                    <path
                      d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-xs font-semibold text-primary-500">
                    Reply
                  </span>
                </div>
              </div>

              {/* Reply text */}
              <p className="text-small-regular text-light-2 mb-4 leading-relaxed">
                {reply.text}
              </p>

              {/* Parent thread */}
              {reply.parentThread && (
                <div className="relative pl-4 border-l-2 border-dark-4 hover:border-primary-500/50 transition-colors">
                  <button
                    onClick={() =>
                      router.push(`/thread/${reply.parentThread._id}`)
                    }
                    className="block text-left group/thread"
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <span className="text-subtle-medium text-gray-1">
                        Replying to
                      </span>
                      <span className="text-subtle-medium text-primary-500 group-hover/thread:underline">
                        @{reply.parentThread.author?.name || "Unknown"}
                      </span>
                    </div>
                    <p className="text-small-regular text-gray-1 line-clamp-2 group-hover/thread:text-light-2 transition-colors">
                      {reply.parentThread.text}
                    </p>
                  </button>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-4 mt-4">
                <button
                  onClick={() =>
                    router.push(
                      `/thread/${reply.parentThread?._id || reply._id}`
                    )
                  }
                  className="group/action flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-dark-3/50 transition-all duration-200"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-gray-1 group-hover/action:text-primary-500 transition-colors"
                  >
                    <path
                      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-subtle-medium text-gray-1 group-hover/action:text-primary-500 transition-colors">
                    View thread
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </article>
      ))}

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
