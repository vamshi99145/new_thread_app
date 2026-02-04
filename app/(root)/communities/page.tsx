// import { currentUser } from "@clerk/nextjs/server";

// import { redirect } from "next/navigation";

// import Searchbar from "@/components/shared/Searchbar";
// import Pagination from "@/components/shared/Pagination";
// import CommunityCard from "@/components/cards/CommunityCard";

// import { fetchUser } from "@/lib/actions/user.actions";
// import { fetchCommunities } from "@/lib/actions/community.actions";

// async function Page({
//   searchParams,
// }: {
//   searchParams: { [key: string]: string | undefined };
// }) {
//   const user = await currentUser();
//   if (!user) return null;

//   const userInfo = await fetchUser(user.id);
//   if (!userInfo?.onboarded) redirect("/onboarding");

//   const result = await fetchCommunities({
//     searchString: searchParams.q,
//     pageNumber: searchParams?.page ? +searchParams.page : 1,
//     pageSize: 25,
//   });

//   return (
//     <>
//       <h1 className='head-text'>Communities</h1>

//       <div className='mt-5'>
//         <Searchbar routeType='communities' />
//       </div>

//       <section className='mt-9 flex flex-wrap gap-4'>
//         {result.communities.length === 0 ? (
//           <p className='no-result'>No Result</p>
//         ) : (
//           <>
//             {result.communities.map((community) => (
//               <CommunityCard
//                 key={community.id}
//                 id={community.id}
//                 name={community.name}
//                 username={community.username}
//                 imgUrl={community.image}
//                 bio={community.bio}
//                 members={community.members}
//               />
//             ))}
//           </>
//         )}
//       </section>

//       <Pagination
//         path='communities'
//         pageNumber={searchParams?.page ? +searchParams.page : 1}
//         isNext={result.isNext}
//       />
//     </>
//   );
// }

// export default Page;





// D:\vamshi krishna\Projects\threads_app\threads_app-master\app\(root)\communities\page.tsx
// app/(root)/communities/page.tsx
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Searchbar from "@/components/shared/Searchbar";
import Pagination from "@/components/shared/Pagination";
import CommunityCard from "@/components/cards/CommunityCard";
import { fetchUser } from "@/lib/actions/user.actions";
import { fetchCommunities } from "@/lib/actions/community.actions";

async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const user = await currentUser();
  if (!user) return null;

  const userInfo = await fetchUser(user.id);
  if (!userInfo?.onboarded) redirect("/onboarding");

  const result = await fetchCommunities({
    searchString: searchParams.q,
    pageNumber: searchParams?.page ? +searchParams.page : 1,
    pageSize: 25,
  });

  return (
    <section className="relative">
      {/* Background gradient effects */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-primary-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-primary-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Section */}
      <div className="relative mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-1.5 h-12 bg-gradient-to-b from-primary-500 to-purple-500 rounded-full" />
          <div>
            <h1 className="text-heading1-bold text-light-1">
              Communities
            </h1>
            <p className="text-base-regular text-gray-1 mt-1">
              Discover and join communities that match your interests
            </p>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 border border-dark-4/30">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary-500/10 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary-500">
                <path
                  d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-small-semibold text-light-1">
                {result.communities.length}
              </p>
              <p className="text-subtle-medium text-gray-1">
                Communities
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Searchbar routeType="communities" />
      </div>

      {/* Communities Grid */}
      <section className="relative mt-9">
        {result.communities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-4">
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-dark-3 to-dark-2 flex items-center justify-center">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-gray-1"
                >
                  <path
                    d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75M9 11a4 4 0 100-8 4 4 0 000 8z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-full blur-xl" />
            </div>
            <h3 className="text-heading3-bold text-light-1 mb-2">
              No communities found
            </h3>
            <p className="text-small-regular text-gray-1 text-center max-w-sm">
              {searchParams.q
                ? `No results for "${searchParams.q}". Try a different search term.`
                : "Be the first to create a community!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {result.communities.map((community, index) => (
              <div
                key={community.id}
                className="animate-slide-in"
                style={{
                  animationDelay: `${index * 0.05}s`,
                  animationFillMode: 'both'
                }}
              >
                <CommunityCard
                  id={community.id}
                  name={community.name}
                  username={community.username}
                  imgUrl={community.image}
                  bio={community.bio}
                  members={community.members}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Pagination */}
      {result.communities.length > 0 && (
        <div className="mt-12">
          <Pagination
            path="communities"
            pageNumber={searchParams?.page ? +searchParams.page : 1}
            isNext={result.isNext}
          />
        </div>
      )}
    </section>
  );
}

export default Page;