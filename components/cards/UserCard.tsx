"use client";
import { Button } from "../ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface Props {
  id: string;
  name: string;
  username: string;
  imgUrl: string;
  personType: string;
}

function UserCard({ id, name, username, imgUrl, personType }: Props) {
  const router = useRouter();

  const isCommunity = personType === "Community";

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-5 border border-dark-4/30 transition-all duration-300 hover:border-dark-4/60 hover:shadow-xl hover:shadow-primary-500/10 hover:scale-[1.02]">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      {/* Animated background pattern */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br from-primary-500/10 to-purple-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative flex items-center justify-between gap-4">
        {/* User Info Section */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          {/* Avatar with gradient ring */}
          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative h-14 w-14 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[2px] transition-transform duration-300 group-hover:scale-110">
              <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
                <Image
                  src={imgUrl}
                  alt="user_logo"
                  fill
                  className="rounded-full object-cover"
                />
              </div>
            </div>

            {/* Status indicator for communities */}
            {isCommunity && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary-500 rounded-full border-2 border-dark-1 flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path 
                    d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" 
                    stroke="white" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </div>

          {/* Name and username */}
          <div className="flex-1 min-w-0">
            <h4 className="text-base-semibold text-light-1 truncate group-hover:text-primary-500 transition-colors duration-200">
              {name}
            </h4>
            <p className="text-small-medium text-gray-1 truncate">
              @{username}
            </p>
            
            {/* Community badge */}
            {isCommunity && (
              <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-500/10 border border-primary-500/20">
                <span className="text-xs font-medium text-primary-500">Community</span>
              </div>
            )}
          </div>
        </div>

        {/* View Button */}
        <Button
          className="relative shrink-0 px-6 py-2 rounded-xl bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 hover:scale-105 active:scale-95 border-0"
          onClick={() => {
            if (isCommunity) {
              router.push(`/communities/${id}`);
            } else {
              router.push(`/profile/${id}`);
            }
          }}
        >
          <span className="flex items-center gap-2">
            View
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none"
              className="group-hover:translate-x-1 transition-transform duration-200"
            >
              <path 
                d="M5 12h14M12 5l7 7-7 7" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Button>
      </div>

      {/* Bottom glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </article>
  );
}

export default UserCard;