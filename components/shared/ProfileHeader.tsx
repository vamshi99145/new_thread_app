// //D:\vamshi krishna\Projects\threads_app\threads_app-master\components\shared\ProfileHeader.tsx

// "use client";

// import Link from "next/link";
// import Image from "next/image";

// interface Props {
//   accountId: string;
//   authUserId: string;
//   name: string;
//   username: string;
//   imgUrl: string;
//   bio: string;
//   type?: 'User' | 'Community';
// }

// function ProfileHeader({
//   accountId,
//   authUserId,
//   name,
//   username,
//   imgUrl,
//   bio,
//   type,
// }: Props) {
//   return (
//     <div className='flex w-full flex-col justify-start'>
//       {/* Header Card */}
//       <div className='relative group rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-6 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300'>
//         {/* Gradient overlay */}
//         <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        
//         <div className='relative flex items-center justify-between'>
//           <div className='flex items-center gap-4'>
//             {/* Avatar with gradient ring */}
//             <div className="relative group/avatar">
//               <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-md opacity-50 group-hover/avatar:opacity-100 transition-opacity duration-300" />
//               <div className='relative h-24 w-24 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[3px] transition-transform duration-300 group-hover/avatar:scale-105'>
//                 <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
//                   <Image
//                     src={imgUrl}
//                     alt='profile'
//                     fill
//                     className='rounded-full object-cover'
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Name and username */}
//             <div className='flex-1'>
//               <h2 className='text-heading3-bold text-light-1 mb-1'>
//                 {name}
//               </h2>
//               <p className='text-base-medium text-gray-1'>@{username}</p>
              
//               {/* Profile badge */}
//               {type === 'Community' && (
//                 <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-500/10 border border-primary-500/20">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-primary-500">
//                     <path
//                       d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                   <span className="text-xs font-semibold text-primary-500">Community</span>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Edit button - only show for own profile */}
//           {accountId === authUserId && type !== "Community" && (
//             <Link href='/profile/edit'>
//               <button className='group/edit relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-dark-3 hover:bg-dark-4 transition-all duration-300 border border-dark-4/50 hover:border-dark-4'>
//                 <svg 
//                   width="18" 
//                   height="18" 
//                   viewBox="0 0 24 24" 
//                   fill="none"
//                   className="text-gray-1 group-hover/edit:text-primary-500 transition-colors"
//                 >
//                   <path
//                     d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                   <path
//                     d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//                 <span className='text-light-2 group-hover/edit:text-light-1 font-semibold transition-colors max-sm:hidden'>
//                   Edit Profile
//                 </span>
//               </button>
//             </Link>
//           )}
//         </div>

//         {/* Bio */}
//         {bio && (
//           <div className="relative mt-6 p-4 rounded-xl bg-dark-3/30 border border-dark-4/20">
//             <p className='text-base-regular text-light-2 leading-relaxed'>
//               {bio}
//             </p>
//           </div>
//         )}
//       </div>

//       {/* Divider */}
//       <div className='mt-8 h-px w-full bg-gradient-to-r from-transparent via-dark-4 to-transparent' />
//     </div>
//   );
// }

// export default ProfileHeader;





// D:\vamshi krishna\Projects\threads_app\threads_app-master\components\shared\ProfileHeader.tsx

"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

interface Props {
  accountId: string;
  authUserId: string;
  name: string;
  username: string;
  imgUrl: string;
  bio: string;
  type?: "User" | "Community";
}

function ProfileHeader({
  accountId,
  authUserId,
  name,
  username,
  imgUrl,
  bio,
  type,
}: Props) {
  const router = useRouter();

  const handleEditProfile = () => {
    router.push("/profile/edit");
  };

  return (
    <div className="flex w-full flex-col justify-start">
      {/* Header Card */}
      <div className="relative group rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-6 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300">
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative group/avatar">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-md opacity-50 group-hover/avatar:opacity-100 transition-opacity duration-300" />
              
              <div className="relative h-24 w-24 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[3px] transition-transform duration-300 group-hover/avatar:scale-105">
                <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
                  <Image
                    src={imgUrl}
                    alt="profile"
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Name & username */}
            <div className="flex-1">
              <h2 className="text-heading3-bold text-light-1 mb-1">
                {name}
              </h2>
              <p className="text-base-medium text-gray-1">@{username}</p>

              {/* Community badge */}
              {type === "Community" && (
                <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-500/10 border border-primary-500/20">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-primary-500"
                  >
                    <path
                      d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-xs font-semibold text-primary-500">
                    Community
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Edit profile button */}
          {accountId === authUserId && type !== "Community" && (
            <button
              onClick={handleEditProfile}
              className="group/edit relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-dark-3 hover:bg-dark-4 transition-all duration-300 border border-dark-4/50 hover:border-dark-4"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="text-gray-1 group-hover/edit:text-primary-500 transition-colors"
              >
                <path
                  d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span className="text-light-2 group-hover/edit:text-light-1 font-semibold transition-colors max-sm:hidden">
                Edit Profile
              </span>
            </button>
          )}
        </div>

        {/* Bio */}
        {bio && (
          <div className="relative mt-6 p-4 rounded-xl bg-dark-3/30 border border-dark-4/20">
            <p className="text-base-regular text-light-2 leading-relaxed">
              {bio}
            </p>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-dark-4 to-transparent" />
    </div>
  );
}

export default ProfileHeader;
