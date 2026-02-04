// import { SignedIn, SignOutButton, OrganizationSwitcher } from "@clerk/nextjs";

// import Image from "next/image";
// import Link from "next/link";
// import {dark } from '@clerk/themes'

// function Topbar(){
//     // const isUerLoggedIn =true;

//     return ( 

// <nav className="topbar">
// <Link href="/" className="flex items-center gap-4">

// <Image src="/assets/logo.svg" alt="logo" width={28} height={28} />
// <p className="text-heading3-bold text-light-1 max-xs:hidden">Threads</p>

// </Link>       
// <div className="flex items-center gap-1">
//     <div className="block md:hidden"></div>
//      <SignedIn>
//         <SignOutButton>
//   <div className="flex cursor-pointer">
//     <Image
//         src="/assets/logout.svg" alt="logout" width={24} height={24} />

//   </div>
//         </SignOutButton>
//      </SignedIn>
// </div>

//     <OrganizationSwitcher 
//         appearance={{
//             baseTheme: dark,
//             elements: {
//                 organizationSwitcherTrigger: "py-2 px-4"
//             }
//         }}
//     />
//  </nav>
//     )
// }

// export default Topbar;


//D:\vamshi krishna\Projects\threads_app\threads_app-master\components\shared\Topbar.tsx
// import { OrganizationSwitcher, SignedIn, SignOutButton } from "@clerk/nextjs";
// import { dark } from "@clerk/themes";
// import Image from "next/image";
// import Link from "next/link";

// function Topbar() {
//   return (
//     <nav className='topbar'>
//       <Link href='/' className='flex items-center gap-4'>
//         <Image src='/assets/logo.svg' alt='logo' width={28} height={28} />
//         <p className='text-heading3-bold text-light-1 max-xs:hidden'>Threads</p>
//       </Link>

//       <div className='flex items-center gap-1'>
//         <div className='block md:hidden'>
//           <SignedIn>
//             <SignOutButton>
//               <div className='flex cursor-pointer'>
//                 <Image
//                   src='/assets/logout.svg'
//                   alt='logout'
//                   width={24}
//                   height={24}
//                 />
//               </div>
//             </SignOutButton>
//           </SignedIn>
//         </div>

//         <OrganizationSwitcher
//           appearance={{
//             baseTheme: dark,
//             elements: {
//               organizationSwitcherTrigger: "py-2 px-4",
//             },
//           }}
//         />
//       </div>
//     </nav>
//   );
// }

// export default Topbar;




// //D:\vamshi krishna\Projects\threads_app\threads_app-master\components\shared\Topbar.tsx
// import { OrganizationSwitcher, SignedIn, SignOutButton, UserButton } from "@clerk/nextjs";
// import { dark } from "@clerk/themes";
// import Image from "next/image";
// import Link from "next/link";

// function Topbar() {
//   return (
//     <nav className='topbar bg-gradient-to-r from-dark-1 via-dark-2 to-dark-1 border-b border-dark-4/20 shadow-lg'>
//       {/* Logo Section */}
//       <Link href='/' className='flex items-center gap-3 group'>
//         <div className='relative w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 p-0.5 group-hover:scale-105 transition-transform'>
//           <div className='w-full h-full bg-dark-1 rounded-lg flex items-center justify-center'>
//             <Image 
//               src='/assets/logo.svg' 
//               alt='logo' 
//               width={20} 
//               height={20}
//               className='brightness-125'
//             />
//           </div>
//         </div>
//         <p className='text-heading3-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent max-xs:hidden'>
//           Threads
//         </p>
//       </Link>

//       {/* Right Side - Profile & Actions */}
//       <div className='flex items-center gap-4'>
//         {/* Mobile Logout */}
//         <div className='block md:hidden'>
//           <SignedIn>
//             <SignOutButton>
//               <div className='flex cursor-pointer p-2 rounded-lg hover:bg-red-500/10 transition-all group'>
//                 <Image
//                   src='/assets/logout.svg'
//                   alt='logout'
//                   width={24}
//                   height={24}
//                   className='group-hover:brightness-125 transition-all'
//                 />
//               </div>
//             </SignOutButton>
//           </SignedIn>
//         </div>

//         {/* Organization Switcher - Enhanced */}
//         <div className='relative'>
//           <div className='absolute inset-0 bg-gradient-to-r from-primary-500/20 to-purple-500/20 rounded-xl blur-md'></div>
//           <OrganizationSwitcher
//             appearance={{
//               baseTheme: dark,
//               elements: {
//                 organizationSwitcherTrigger: 
//                   "relative py-2 px-4 bg-dark-3/80 backdrop-blur-sm border border-dark-4/30 rounded-xl hover:bg-dark-3 hover:border-primary-500/30 transition-all shadow-lg",
//                 organizationSwitcherTriggerIcon: "text-primary-500",
//                 avatarBox: "w-8 h-8 ring-2 ring-primary-500/30",
//                 userPreviewTextContainer: "text-light-1",
//                 organizationPreviewTextContainer: "text-light-1",
//               },
//             }}
//           />
//         </div>

//         {/* User Button - More Visible Alternative */}
//         <div className='relative hidden md:block'>
//           <div className='absolute inset-0 bg-gradient-to-r from-primary-500/20 to-purple-500/20 rounded-full blur-md'></div>
//           <UserButton
//             appearance={{
//               baseTheme: dark,
//               elements: {
//                 avatarBox: "relative w-10 h-10 ring-2 ring-primary-500/30 hover:ring-primary-500/50 transition-all",
//                 userButtonPopoverCard: "bg-dark-2 border border-dark-4/30 shadow-2xl",
//                 userButtonPopoverActions: "bg-dark-3",
//               },
//             }}
//             afterSignOutUrl="/sign-in"
//           />
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Topbar;












// components/shared/Topbar.tsx
import {
  OrganizationSwitcher,
  SignedIn,
  SignOutButton,
  UserButton,
} from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import Image from "next/image";
import Link from "next/link";

function Topbar() {
  return (
    <nav className="topbar bg-gradient-to-r from-dark-1 via-dark-2 to-dark-1 border-b border-dark-4/20 shadow-lg px-6">
      
      {/* 🔹 LEFT: Brand */}
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 p-0.5 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-dark-1 rounded-lg flex items-center justify-center">
              <Image
                src="/assets/logo.svg"
                alt="logo"
                width={20}
                height={20}
                className="brightness-125"
              />
            </div>
          </div>

          <div className="flex flex-col leading-tight max-xs:hidden">
            <p className="text-heading3-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent">
              Threads
            </p>
            <span className="text-[11px] text-light-3/70 font-medium">
              Share • Connect • Inspire
            </span>
          </div>
        </Link>
      </div>


      {/* 🔹 RIGHT: Actions */}
      <div className="flex items-center gap-4">
        
        {/* ➕ Quick Create Thread */}
        <Link
          href="/create-thread"
          className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl
          bg-dark-3/60 hover:bg-primary-500/10 border border-dark-4/30
          transition-all text-sm text-light-2"
        >
          <span className="text-lg leading-none">＋</span>
          Create
        </Link>

        {/* Mobile Logout */}
        <div className="block md:hidden">
          <SignedIn>
            <SignOutButton>
              <div className="flex cursor-pointer p-2 rounded-lg hover:bg-red-500/10 transition-all">
                <Image
                  src="/assets/logout.svg"
                  alt="logout"
                  width={24}
                  height={24}
                />
              </div>
            </SignOutButton>
          </SignedIn>
        </div>

        {/* Organization Switcher */}
        <OrganizationSwitcher
          appearance={{
            baseTheme: dark,
            elements: {
              organizationSwitcherTrigger:
                "py-2 px-4 bg-dark-3/80 backdrop-blur-sm border border-dark-4/30 rounded-xl hover:border-primary-500/30 transition-all",
              avatarBox: "w-8 h-8 ring-2 ring-primary-500/30",
            },
          }}
        />

        {/* User Button */}
        <div className="hidden md:block">
          <UserButton
            appearance={{
              baseTheme: dark,
              elements: {
                avatarBox:
                  "w-10 h-10 ring-2 ring-primary-500/30 hover:ring-primary-500/50 transition-all",
                userButtonPopoverCard:
                  "bg-dark-2 border border-dark-4/30 shadow-2xl",
              },
            }}
            afterSignOutUrl="/sign-in"
          />
        </div>
      </div>
    </nav>
  );
}

export default Topbar;
