// import Image from "next/image";
// import { Button } from "../ui/button";
// import Link from "next/link";


// interface Props {
//   id: string;
//   name: string;
//   username: string;
//   imgUrl: string;
//   bio: string;
//   members: {
//     image: string;
//   }[];
// }

// function CommunityCard({ id, name, username, imgUrl, bio, members }: Props) {
//   return (
//     <article className='community-card'>
//       <div className='flex flex-wrap items-center gap-3'>
//         <Link href={`/communities/${id}`} className='relative h-12 w-12'>
//           <Image
//             src={imgUrl}
//             alt='community_logo'
//             fill
//             className='rounded-full object-cover'
//           />
//         </Link>

//         <div>
//           <Link href={`/communities/${id}`}>
//             <h4 className='text-base-semibold text-light-1'>{name}</h4>
//           </Link>
//           <p className='text-small-medium text-gray-1'>@{username}</p>
//         </div>
//       </div>

//       <p className='mt-4 text-subtle-medium text-gray-1'>{bio}</p>

//       <div className='mt-5 flex flex-wrap items-center justify-between gap-3'>
//         <Link href={`/communities/${id}`}>
//           <Button size='sm' className='community-card_btn'>
//             View
//           </Button>
//         </Link>

//         {members.length > 0 && (
//           <div className='flex items-center'>
//             {members.map((member, index) => (
//               <Image
//                 key={index}
//                 src={member.image}
//                 alt={`user_${index}`}
//                 width={28}
//                 height={28}
//                 className={`${
//                   index !== 0 && "-ml-2"
//                 } rounded-full object-cover`}
//               />
//             ))}
//             {members.length > 3 && (
//               <p className='ml-1 text-subtle-medium text-gray-1'>
//                 {members.length}+ Users
//               </p>
//             )}
//           </div>
//         )}
//       </div>
//     </article>
//   );
// }

// export default CommunityCard;




// import Image from "next/image";
// import Link from "next/link";

// import { Button } from "../ui/button";

// interface Props {
//   id: string;
//   name: string;
//   username: string;
//   imgUrl: string;
//   bio: string;
//   members: {
//     image: string;
//   }[];
// }

// function CommunityCard({ id, name, username, imgUrl, bio, members }: Props) {
//   return (
//     <article className='community-card'>
//       <div className='flex flex-wrap items-center gap-3'>
//         <Link href={`/communities/${id}`} className='relative h-12 w-12'>
//           <Image
//             src={imgUrl}
//             alt='community_logo'
//             fill
//             className='rounded-full object-cover'
//           />
//         </Link>

//         <div>
//           <Link href={`/communities/${id}`}>
//             <h4 className='text-base-semibold text-light-1'>{name}</h4>
//           </Link>
//           <p className='text-small-medium text-gray-1'>@{username}</p>
//         </div>
//       </div>

//       <p className='mt-4 text-subtle-medium text-gray-1'>{bio}</p>

//       <div className='mt-5 flex flex-wrap items-center justify-between gap-3'>
//         <Link href={`/communities/${id}`}>
//           <Button size='sm' className='community-card_btn'>
//             View
//           </Button>
//         </Link>

//         {members.length > 0 && (
//           <div className='flex items-center'>
//             {members.map((member, index) => (
//               <Image
//                 key={index}
//                 src={member.image}
//                 alt={`user_${index}`}
//                 width={28}
//                 height={28}
//                 className={`${
//                   index !== 0 && "-ml-2"
//                 } rounded-full object-cover`}
//               />
//             ))}
//             {members.length > 3 && (
//               <p className='ml-1 text-subtle-medium text-gray-1'>
//                 {members.length}+ Users
//               </p>
//             )}
//           </div>
//         )}
//       </div>
//     </article>
//   );
// }

// export default CommunityCard;



"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";

interface Props {
  id: string;
  name: string;
  username: string;
  imgUrl: string;
  bio: string;
  members: {
    image: string;
  }[];
}

function CommunityCard({ id, name, username, imgUrl, bio, members }: Props) {
  const router = useRouter();

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/10 hover:scale-[1.02]">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      {/* Animated background pattern */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br from-primary-500/10 to-purple-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Card Content */}
      <div className="relative p-6">
        {/* Header Section */}
        <div className="flex items-start justify-between gap-4 mb-4">
          {/* Community Avatar */}
          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative h-20 w-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[3px] transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full rounded-2xl overflow-hidden bg-dark-2">
                <Image
                  src={imgUrl}
                  alt={name}
                  fill
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>

            {/* Community badge */}
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary-500 rounded-full border-2 border-dark-1 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path 
                  d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" 
                  stroke="white" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* View Button (Desktop) */}
          <Button
            onClick={() => router.push(`/communities/${id}`)}
            className="hidden sm:flex relative shrink-0 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 hover:scale-105 active:scale-95 border-0"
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

        {/* Community Info */}
        <div className="mb-4">
          <h4 className="text-base-semibold text-light-1 truncate mb-1 group-hover:text-primary-500 transition-colors duration-200">
            {name}
          </h4>
          <p className="text-small-medium text-gray-1 truncate">
            @{username}
          </p>
        </div>

        {/* Bio */}
        {bio && (
          <p className="text-small-regular text-light-2 line-clamp-2 mb-4 leading-relaxed">
            {bio}
          </p>
        )}

        {/* Members Section */}
        <div className="flex items-center justify-between pt-4 border-t border-dark-4/30">
          <div className="flex items-center gap-2">
            {/* Member avatars */}
            <div className="flex -space-x-2">
              {members.slice(0, 3).map((member, index) => (
                <div
                  key={index}
                  className="relative w-8 h-8 rounded-full border-2 border-dark-1 bg-dark-2 overflow-hidden"
                >
                  <Image
                    src={member.image}
                    alt="member"
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
              ))}
              {members.length > 3 && (
                <div className="relative w-8 h-8 rounded-full border-2 border-dark-1 bg-dark-3 flex items-center justify-center">
                  <span className="text-xs font-semibold text-gray-1">
                    +{members.length - 3}
                  </span>
                </div>
              )}
            </div>

            {/* Member count */}
            <div className="flex items-center gap-1">
              <span className="text-small-semibold text-light-1">
                {members.length}
              </span>
              <span className="text-subtle-medium text-gray-1">
                {members.length === 1 ? "member" : "members"}
              </span>
            </div>
          </div>

          {/* View Button (Mobile) */}
          <Button
            onClick={() => router.push(`/communities/${id}`)}
            className="sm:hidden relative shrink-0 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 hover:scale-105 active:scale-95 border-0"
          >
            View
          </Button>
        </div>
      </div>

      {/* Bottom glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </article>
  );
}

export default CommunityCard;