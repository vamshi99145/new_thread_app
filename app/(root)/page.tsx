




// // app/(root)/page.tsx
// import { currentUser } from "@clerk/nextjs/server";
// import { redirect } from "next/navigation";
// import ThreadCard from "@/components/cards/ThreadCard";
// import Pagination from "@/components/shared/Pagination";
// import { fetchPosts } from "@/lib/actions/thread.actions";
// import { fetchUser } from "@/lib/actions/user.actions";

// export default async function Home({
//   searchParams,
// }: {
//   searchParams: Promise<{ [key: string]: string | undefined }>;
// }) {
  
//   const resolvedSearchParams = await searchParams;
//   const page = resolvedSearchParams?.page ? Number(resolvedSearchParams.page) : 1;
//   const user = await currentUser();
//   if (!user) return null;

//   const userInfo = await fetchUser(user.id);
//   if (!userInfo?.onboarded) redirect("/onboarding");

//   const result = await fetchPosts(page,30);

//   return (
//     <>
//       <h1 className='head-text text-left'>Home</h1>

//       <section className='mt-9 flex flex-col gap-10'>
//         {result.posts.length === 0 ? (
//           <p className='no-result'>No threads found</p>
//         ) : (
//           <>
//             {result.posts.map((post: any) => (
//               <ThreadCard
//                 key={post._id}
//                 id={post._id}
//                 currentUserId={user.id}
//                 parentId={post.parentId}
//                 content={post.text}
//                 author={{
//                   name: post.author?.name || "Unknown",
//                   image: post.author?.image || "/assets/user.svg",
//                   id: post.author?.id || "", 
//                 }}
//                 community={post.community}
//                 createdAt={post.createdAt}
//                 comments={post.children}
//                 likes={post.likes || []}
//                 path="/"
//               />
//             ))}
//           </>
//         )}
//       </section>

//       <Pagination
//         path='/'
//         pageNumber={page}
//         isNext={result.isNext}
//       />
//     </>
//   );
// }



// D:\vamshi krishna\Projects\threads_app\threads_app-master\app\(root)\page.tsx
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import ThreadCard from "@/components/cards/ThreadCard";
import { fetchPosts } from "@/lib/actions/thread.actions";
import { fetchUser } from "@/lib/actions/user.actions";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ cursor?: string }>;
}) {
  // ✅ unwrap searchParams (VERY IMPORTANT)
  const resolvedSearchParams = await searchParams;

  const user = await currentUser();
  // if (!user) return null;

    if (!user) redirect("/sign-in");

  const userInfo = await fetchUser(user.id);
  if (!userInfo?.onboarded) redirect("/onboarding");

  // ✅ cursor-based fetch
  const result = await fetchPosts({
    pageSize: 30,
    lastCreatedAt: resolvedSearchParams?.cursor ?? null,
  });

  return (
    <>
      <h1 className="head-text text-left">Home</h1>

      <section className="mt-9 flex flex-col gap-10">
        {result.posts.length === 0 ? (
          <p className="no-result">No threads found</p>
        ) : (
          <>
            {result.posts.map((post: any) => (
              <ThreadCard
                key={post._id}
                id={post._id}
                currentUserId={user.id}
                parentId={post.parentId}
                content={post.text}
                author={{
                  name: post.author?.name || "Unknown",
                  image: post.author?.image || "/assets/user.svg",
                  id: post.author?.id || "",
                }}
                community={post.community}
                createdAt={post.createdAt}
                comments={post.children}
                likes={post.likes || []}
                path="/"
              />
            ))}

            {/* ✅ Cursor pagination button */}
            {result.hasNextPage && result.nextCursor && (
              <a
                href={`/?cursor=${result.nextCursor}`}
                className="mx-auto mt-6 rounded-lg bg-primary-500 px-6 py-2 text-white text-center"
              >
                Load more
              </a>
            )}
          </>
        )}
      </section>
    </>
  );
}
