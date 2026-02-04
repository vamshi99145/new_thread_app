// //D:\vamshi krishna\Projects\threads_app\threads_app-master\app\(root)\create-thread\page.tsx

// import { currentUser } from "@clerk/nextjs/server";

// import { redirect } from "next/navigation";

// import PostThread from "@/components/forms/PostThread";
// import { fetchUser } from "@/lib/actions/user.actions";

// async function Page() {
//   const user = await currentUser();
//   if (!user) return null;

//   // fetch organization list created by user
//   const userInfo = await fetchUser(user.id);
//   if (!userInfo?.onboarded) redirect("/onboarding");

//   return (
//     <>
//       <h1 className='head-text'>Create Thread</h1>

//       <PostThread userId={userInfo._id} />
//     </>
//   );
// }

// export default Page;



// app/(root)/create-thread/page.tsx
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import PostThread from "@/components/forms/PostThread";
import { fetchUser } from "@/lib/actions/user.actions";
import Image from "next/image";

async function Page() {
  const user = await currentUser();
  if (!user) return null;

  const userInfo = await fetchUser(user.id);
  if (!userInfo?.onboarded) redirect("/onboarding");

  return (
    <section className="relative">
      {/* Background gradient */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-primary-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-primary-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative mb-8">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-1.5 h-12 bg-gradient-to-b from-primary-500 to-purple-500 rounded-full" />
          <div>
            <h1 className="text-heading1-bold text-light-1 bg-gradient-to-r from-light-1 to-gray-1 bg-clip-text">
              Create Thread
            </h1>
            <p className="text-base-regular text-gray-1 mt-1">
              Share your thoughts with the community
            </p>
          </div>
        </div>

        {/* User info card */}
        <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 border border-dark-4/30 mt-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-sm opacity-50" />
            <div className="relative h-12 w-12 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[2px]">
              <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
                <Image
                  src={user.imageUrl}
                  alt={user.firstName || "User"}
                  fill
                  className="rounded-full object-cover"
                />
              </div>
            </div>
          </div>
          <div>
            <p className="text-base-semibold text-light-1">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-subtle-medium text-gray-1">
              @{user.username || userInfo.username}
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <PostThread userId={userInfo._id} userImage={user.imageUrl} />
    </section>
  );
}

export default Page;