//D:\vamshi krishna\Projects\threads_app\threads_app-master\app\(root)\thread\[id]\page.tsx

// import { redirect, notFound } from "next/navigation";
// import { currentUser } from "@clerk/nextjs/server";
// import ThreadCard from "@/components/cards/ThreadCard";
// import { fetchUser } from "@/lib/actions/user.actions";
// import { fetchThreadById } from "@/lib/actions/thread.actions";
// import Comment from "@/components/forms/comment";

// export const revalidate = 0;

// type PageProps = {
//   params: Promise<{ id: string }>;
// };

// export default async function ThreadPage({ params }: PageProps) {
//   // Await the params promise
//   const { id: threadId } = await params;

//   if (!threadId) return notFound();

//   const user = await currentUser();
//   if (!user) return redirect("/login");

//   const userInfo = await fetchUser(user.id);
//   if (!userInfo?.onboarded) redirect("/onboarding");

//   const thread = await fetchThreadById(threadId);
//   if (!thread) return notFound();

//   return (
//     <section className="relative">
//       <ThreadCard
//         id={thread._id}
//         currentUserId={user.id}
//         parentId={thread.parentId}
//         content={thread.text}
//         author={thread.author}
//         community={thread.community}
//         createdAt={thread.createdAt}
//         comments={thread.children}
//          likes={thread.likes || {}}
//           path="/"
//       />

//       <div className="mt-7">
//         <Comment
//           threadId={threadId}
//           currentUserImg={user.imageUrl}
//           currentUserId={JSON.stringify(userInfo._id)}
//         />
//       </div>

//       <div className="mt-10">
//         {thread.children.map((child: any) => (
//           <ThreadCard
//             key={child._id}
//             id={child._id}
//             currentUserId={user.id}
//             parentId={child.parentId}
//             content={child.text}
//             author={child.author}
//             community={child.community}
//             createdAt={child.createdAt}
//             comments={child.children}
//               likes={child.likes}
//              isComment={true}
//               path="/" 
//           />
//         ))}
//       </div>
//     </section>
//   );
// }



import { redirect, notFound } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import ThreadCard from "@/components/cards/ThreadCard";
import { fetchUser } from "@/lib/actions/user.actions";
import { fetchThreadById } from "@/lib/actions/thread.actions";
import Comment from "@/components/forms/comment";

export const revalidate = 0;

type ThreadPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ThreadPage({ params }: ThreadPageProps) {
  const { id: threadId } = await params;

  if (!threadId) return notFound();

  const user = await currentUser();
  if (!user) return redirect("/login");

  const userInfo = await fetchUser(user.id);
  if (!userInfo?.onboarded) redirect("/onboarding");

  const thread = await fetchThreadById(threadId);
  if (!thread) return notFound();

  return (
    <section className="relative">
      <ThreadCard
        id={thread._id}
        currentUserId={user.id}
        parentId={thread.parentId}
        content={thread.text}
        author={thread.author}
        community={thread.community}
        createdAt={thread.createdAt}
        comments={thread.children}
        likes={thread.likes || []}
        path="/"
      />

      <div className="mt-7">
        <Comment
          threadId={threadId}
          currentUserImg={user.imageUrl}
          currentUserId={JSON.stringify(userInfo._id)}
        />
      </div>

      <div className="mt-10">
        {thread.children.map((child: any) => (
          <ThreadCard
            key={child._id}
            id={child._id}
            currentUserId={user.id}
            parentId={child.parentId}
            content={child.text}
            author={child.author}
            community={child.community}
            createdAt={child.createdAt}
            comments={child.children}
            likes={child.likes || []}
            isComment={true}
            path="/" 
          />
        ))}
      </div>
    </section>
  );
}