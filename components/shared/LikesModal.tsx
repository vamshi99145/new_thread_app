
// //D:\vamshi krishna\Projects\threads_app\threads_app-master\components\shared\LikesModal.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


interface Props {
  users: any[];
  onClose: () => void;
}

export default function LikesModal({ users, onClose }: Props) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    setTimeout(() => setIsVisible(true), 10);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 200); // Wait for animation to complete
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 transition-all duration-300 ${
        isVisible ? "bg-black/70 backdrop-blur-sm" : "bg-black/0"
      }`}
      onClick={handleClose}
    >
      <div
        className={`relative bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 rounded-2xl w-full max-w-md shadow-2xl border border-dark-4/50 transition-all duration-300 ${
          isVisible
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-4"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl pointer-events-none" />

        {/* Header */}
        <div className="relative flex items-center justify-between p-6 border-b border-dark-4/30">
          <div className="flex items-center gap-2">
            <div className="w-1 h-6 bg-gradient-to-b from-primary-500 to-purple-500 rounded-full" />
            <h3 className="text-heading3-bold text-light-1 bg-gradient-to-r from-light-1 to-gray-1 bg-clip-text">
              Liked by
            </h3>
          </div>
          
          <button
            onClick={handleClose}
            className="group flex items-center justify-center w-8 h-8 rounded-full bg-dark-3/50 hover:bg-dark-3 transition-all duration-200 hover:rotate-90"
          >
            <span className="text-gray-1 group-hover:text-light-1 text-xl transition-colors">
              ✕
            </span>
          </button>
        </div>

        {/* Users List */}
        <div className="relative px-6 py-4 max-h-[400px] overflow-y-auto custom-scrollbar">
          {users.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-dark-3/50 flex items-center justify-center mb-4">
                <span className="text-3xl">💔</span>
              </div>
              <p className="text-gray-1 text-small-regular">No likes yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {users.map((user, index) => (
                <Link
                  key={user._id || user.id}
                  href={`/profile/${user.id}`}
                  onClick={handleClose}
                  className="group flex items-center gap-4 p-3 rounded-xl hover:bg-dark-3/50 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    animation: `slideIn 0.3s ease-out ${index * 0.05}s both`,
                  }}
                >
                  {/* User Avatar with Gradient Ring */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[2px]">
                      <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
                        <Image
                          src={user.image}
                          alt={user.name}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-base-semibold text-light-1 truncate group-hover:text-primary-500 transition-colors">
                      {user.name}
                    </p>
                    <p className="text-small-regular text-gray-1 truncate">
                      @{user.username || user.id.slice(0, 12)}
                    </p>
                  </div>

                  {/* Arrow Icon */}
                  <div className="text-gray-1 group-hover:text-primary-500 group-hover:translate-x-1 transition-all duration-200">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7.5 15L12.5 10L7.5 5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Count */}
        {users.length > 0 && (
          <div className="relative px-6 py-4 border-t border-dark-4/30">
            <p className="text-subtle-medium text-gray-1 text-center">
              {users.length} {users.length === 1 ? "like" : "likes"}
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(
            to bottom,
            rgb(133, 77, 255),
            rgb(168, 85, 247)
          );
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(
            to bottom,
            rgb(153, 97, 255),
            rgb(188, 105, 267)
          );
        }
      `}</style>
    </div>
  );
}