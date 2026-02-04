
//D:\vamshi krishna\Projects\threads_app\threads_app-master\components\forms\DeleteThread.tsx
"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { deleteThread } from "@/lib/actions/thread.actions";
import { useState } from "react";

interface Props {
  threadId: string;
  currentUserId: string;
  authorId: string;
  parentId: string | null;
  isComment?: boolean;
}

function DeleteThread({
  threadId,
  currentUserId,
  authorId,
  parentId,
  isComment,
}: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  if (currentUserId !== authorId) return null;

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      setShowModal(false);

      // ✅ Pass threadId directly - it's already a string!
      await deleteThread(threadId, pathname);

      // ✅ Stay on the current page and just refresh
      router.refresh();
      
    } catch (error) {
      console.error("Error deleting thread:", error);
      alert("Failed to delete. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      {/* Delete Button */}
      <button
        onClick={() => setShowModal(true)}
        disabled={isDeleting}
        className={`group relative p-2 rounded-lg transition-all duration-200 ${
          isDeleting 
            ? "opacity-50 cursor-not-allowed" 
            : "hover:bg-red-500/10 active:scale-95"
        }`}
        title={isComment ? "Delete comment" : "Delete thread"}
      >
        <Image
          src='/assets/delete.svg'
          alt='delete'
          width={18}
          height={18}
          className={`object-contain transition-all ${
            isDeleting 
              ? "opacity-50" 
              : "group-hover:brightness-125"
          }`}
        />
        
        {isDeleting && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </button>

      {/* Delete Confirmation Modal */}
      {showModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div 
            className="relative bg-dark-2 border border-dark-4 rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none"
                  className="text-red-500"
                >
                  <path 
                    d="M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-heading3-bold text-light-1 mb-2">
                  Delete {isComment ? "Comment" : "Thread"}?
                </h3>
                <p className="text-base-regular text-gray-1">
                  {isComment 
                    ? "This comment will be permanently deleted. This action cannot be undone."
                    : "This thread and all its comments will be permanently deleted. This action cannot be undone."
                  }
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-dark-3 hover:bg-dark-4 text-light-2 font-semibold transition-all duration-200 border border-dark-4"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DeleteThread;