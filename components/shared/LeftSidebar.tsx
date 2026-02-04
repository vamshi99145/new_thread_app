
//D:\vamshi krishna\Projects\threads_app\threads_app-master\components\shared\LeftSidebar.tsx


// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { SignOutButton, SignedIn, useAuth } from "@clerk/nextjs";

// import { sidebarLinks } from "@/constants";

// const LeftSidebar = () => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const { userId } = useAuth();
  
//   console.log("userId:", userId);

//   return (
//     <section className='custom-scrollbar leftsidebar'>
//       <div className='flex w-full flex-1 flex-col gap-6 px-6'>
//         {sidebarLinks.map((link) => {
//           const isActive =
//             (pathname.includes(link.route) && link.route.length > 1) ||
//             pathname === link.route;

//           // ✅ DON'T modify link.route! Create a NEW variable instead
//           const route = link.route === "/profile" && userId 
//             ? `/profile/${userId}` 
//             : link.route;

//           console.log("route:", route);

//           return (
//             <Link
//               href={route}
//               key={link.label}
//               className={`leftsidebar_link ${isActive && "bg-primary-500 "}`}
//             >
//               <Image
//                 src={link.imgURL}
//                 alt={link.label}
//                 width={24}
//                 height={24}
//               />

//               <p className='text-light-1 max-lg:hidden'>{link.label}</p>
//             </Link>
//           );
//         })}
//       </div>

//       <div className='mt-10 px-6'>
//         <SignedIn>
//           <SignOutButton redirectUrl="/sign-in">
//             <div className='flex cursor-pointer gap-4 p-4'>
//               <Image
//                 src='/assets/logout.svg'
//                 alt='logout'
//                 width={24}
//                 height={24}
//               />

//               <p className='text-light-2 max-lg:hidden'>Logout</p>
//             </div>
//           </SignOutButton>
//         </SignedIn>
//       </div>
//     </section>
//   );
// };

// export default LeftSidebar;



// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { SignOutButton, SignedIn, useAuth } from "@clerk/nextjs";
// import { sidebarLinks } from "@/constants";

// const LeftSidebar = () => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const { userId } = useAuth();

//   return (
//     <section className='custom-scrollbar leftsidebar bg-gradient-to-b from-dark-1 via-dark-2 to-dark-1 border-r border-dark-4/20'>
    
//       {/* Navigation Links */}
//       <div className='flex w-full flex-1 flex-col gap-2 px-4 py-6'>
//         {sidebarLinks.map((link) => {
//           const isActive =
//             (pathname.includes(link.route) && link.route.length > 1) ||
//             pathname === link.route;

//           const route = link.route === "/profile" && userId 
//             ? `/profile/${userId}` 
//             : link.route;

//           return (
//             <Link
//               href={route}
//               key={link.label}
//               className={`group relative flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-300 ${
//                 isActive 
//                   ? "bg-gradient-to-r from-primary-500/20 to-purple-500/20 shadow-lg shadow-primary-500/10" 
//                   : "hover:bg-dark-3/50"
//               }`}
//             >
//               {/* Active indicator */}
//               {isActive && (
//                 <div className='absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-primary-500 to-purple-500 rounded-r-full' />
//               )}

//               {/* Icon with gradient on active */}
//               <div className={`relative transition-transform duration-300 ${
//                 isActive ? "scale-110" : "group-hover:scale-110"
//               }`}>
//                 <Image
//                   src={link.imgURL}
//                   alt={link.label}
//                   width={24}
//                   height={24}
//                   className={isActive ? "brightness-125" : ""}
//                 />
//               </div>

//               {/* Label */}
//               <p className={`text-base-semibold max-lg:hidden transition-colors ${
//                 isActive 
//                   ? "text-light-1" 
//                   : "text-gray-1 group-hover:text-light-2"
//               }`}>
//                 {link.label}
//               </p>

//               {/* Hover glow effect */}
//               {!isActive && (
//                 <div className='absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/0 to-purple-500/0 group-hover:from-primary-500/5 group-hover:to-purple-500/5 transition-all duration-300' />
//               )}
//             </Link>
//           );
//         })}
//       </div>

//       {/* Logout Section */}
//       <div className='px-4 pb-6 border-t border-dark-4/20 pt-4'>
//         <SignedIn>
//           <SignOutButton redirectUrl="/sign-in">
//             <div className='group flex cursor-pointer items-center gap-4 rounded-xl px-4 py-3.5 hover:bg-red-500/10 transition-all duration-300'>
//               <Image
//                 src='/assets/logout.svg'
//                 alt='logout'
//                 width={24}
//                 height={24}
//                 className='group-hover:brightness-125 transition-all'
//               />
//               <p className='text-base-semibold text-gray-1 group-hover:text-red-400 max-lg:hidden transition-colors'>
//                 Logout
//               </p>
//             </div>
//           </SignOutButton>
//         </SignedIn>
//       </div>
//     </section>
//   );
// };

// export default LeftSidebar;

"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { SignOutButton, SignedIn, useAuth } from "@clerk/nextjs";
import { sidebarLinks } from "@/constants";

const LeftSidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { userId } = useAuth();

  return (
    <section className='custom-scrollbar leftsidebar bg-gradient-to-b from-dark-1 via-dark-2 to-dark-1 border-r border-dark-4/20'>
      
      {/* Navigation Links */}
      <div className='flex w-full flex-1 flex-col gap-2 px-4 py-6'>
        {sidebarLinks.map((link) => {
          const isActive =
            (pathname.includes(link.route) && link.route.length > 1) ||
            pathname === link.route;

          const route =
            link.route === "/profile" && userId
              ? `/profile/${userId}`
              : link.route;

          return (
            <div
              key={link.label}
              onClick={() => router.push(route)}
              className={`group relative flex cursor-pointer items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-primary-500/20 to-purple-500/20 shadow-lg shadow-primary-500/10"
                  : "hover:bg-dark-3/50"
              }`}
            >
              {/* Active indicator */}
              {isActive && (
                <div className='absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-primary-500 to-purple-500 rounded-r-full' />
              )}

              {/* Icon */}
              <div
                className={`relative transition-transform duration-300 ${
                  isActive ? "scale-110" : "group-hover:scale-110"
                }`}
              >
                <Image
                  src={link.imgURL}
                  alt={link.label}
                  width={24}
                  height={24}
                  className={isActive ? "brightness-125" : ""}
                />
              </div>

              {/* Label */}
              <p
                className={`text-base-semibold max-lg:hidden transition-colors ${
                  isActive
                    ? "text-light-1"
                    : "text-gray-1 group-hover:text-light-2"
                }`}
              >
                {link.label}
              </p>

              {/* Hover glow */}
              {!isActive && (
                <div className='absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/0 to-purple-500/0 group-hover:from-primary-500/5 group-hover:to-purple-500/5 transition-all duration-300' />
              )}
            </div>
          );
        })}
      </div>

      {/* Logout Section */}
      <div className='px-4 pb-6 border-t border-dark-4/20 pt-4'>
        <SignedIn>
          <SignOutButton redirectUrl="/sign-in">
            <div className='group flex cursor-pointer items-center gap-4 rounded-xl px-4 py-3.5 hover:bg-red-500/10 transition-all duration-300'>
              <Image
                src='/assets/logout.svg'
                alt='logout'
                width={24}
                height={24}
                className='group-hover:brightness-125 transition-all'
              />
              <p className='text-base-semibold text-gray-1 group-hover:text-red-400 max-lg:hidden transition-colors'>
                Logout
              </p>
            </div>
          </SignOutButton>
        </SignedIn>
      </div>
    </section>
  );
};

export default LeftSidebar;
