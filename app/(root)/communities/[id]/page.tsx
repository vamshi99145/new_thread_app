
// import { currentUser } from "@clerk/nextjs/server";



// import ProfileHeader from "@/components/shared/ProfileHeader";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { communityTabs } from "@/constants";
// import Image from "next/image";
// import ThreadsTab from "@/components/shared/ThreadsTab";
// import { fetchCommunityDetails } from "@/lib/actions/community.actions";
// import UserCard from "@/components/cards/UserCard";


// async function Page({params}: {params : {id: string}}) {
//   const user = await currentUser();
//   if (!user) return null;

//   const communityDetails=await fetchCommunityDetails(params.id)

//     return (
//         <section>
//         <ProfileHeader
//           accountId={communityDetails.id}
//           authUserId={communityDetails.id}
//           name={communityDetails.name}
//           username={communityDetails.username}
//           imgUrl={communityDetails.image}
//           bio={communityDetails.bio}
//           type="Community"
//         />

//         <div className="mt-9">
//           <Tabs defaultValue ="threads" className="w-full">
//             <TabsList className="tab">
//        {communityTabs.map((tab) => (
//         <TabsTrigger key ={tab.label} value={tab.value} className="tab">
//           <Image 
//           src={tab.icon}
//           alt={tab.label}
//           width={24}
//           height={24}
//           className="object-contain" 
//           />
//           <p className="max-sm:hidden">{tab.label}</p>

//        {tab.label==='Threads' && (
//         <p className="ml-1 rounded-sm bg-light-4 px-2 py-1 !text-tiny-medium text-light-2">
//           {communityDetails?.threads?.length}
//         </p>
//        )}

//         </TabsTrigger>
//        ))}
//             </TabsList>

//         <TabsContent value ="members" className="w-full text-light-1">
//       <section className="mt-9 flex flex-col gap-10">
//      {communityDetails?.members.map((member: any) => (
//          <UserCard 
//           key={member._id}
//           id={member.id}
//           name={member.name}
//           username={member.username}
//           imgUrl={member.image}
//           personType="User"
//         />
//      ))}
//       </section>
//         </TabsContent>

//         <TabsContent value ="requests" className="w-full text-light-1">
//         <ThreadsTab  
//           currentUserId={user.id}
//           accountId={communityDetails._id}
//           accountType="Community"
//         />
//         </TabsContent>



//           </Tabs>
//         </div>
//         </section>
//     )
// }

// export default Page;

// // const Page= async () =>{
// //   return (
// //     <section>
// //       Profile
// //     </section>
// //   )
// // }

// // export default Page;


// import Image from "next/image";
// import { currentUser } from "@clerk/nextjs/server";
// import { communityTabs } from "@/constants";
// import UserCard from "@/components/cards/UserCard";
// import ThreadsTab from "@/components/shared/ThreadsTab";
// import ProfileHeader from "@/components/shared/ProfileHeader";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { fetchCommunityDetails } from "@/lib/actions/community.actions";

// async function Page({ params }: { params: { id: string } }) {
//   const user = await currentUser();
//   if (!user) return null;

//   const communityDetails = await fetchCommunityDetails(params.id);

//   return (
//     <section>
//       <ProfileHeader
//         accountId={communityDetails.createdBy.id}
//         authUserId={user.id}
//         name={communityDetails.name}
//         username={communityDetails.username}
//         imgUrl={communityDetails.image}
//         bio={communityDetails.bio}
//         type='Community'
//       />

//       <div className='mt-9'>
//         <Tabs defaultValue='threads' className='w-full'>
//           <TabsList className='tab'>
//             {communityTabs.map((tab) => (
//               <TabsTrigger key={tab.label} value={tab.value} className='tab'>
//                 <Image
//                   src={tab.icon}
//                   alt={tab.label}
//                   width={24}
//                   height={24}
//                   className='object-contain'
//                 />
//                 <p className='max-sm:hidden'>{tab.label}</p>

//                 {tab.label === "Threads" && (
//                   <p className='ml-1 rounded-sm bg-light-4 px-2 py-1 !text-tiny-medium text-light-2'>
//                     {communityDetails.threads.length}
//                   </p>
//                 )}
//               </TabsTrigger>
//             ))}
//           </TabsList>

//           <TabsContent value='threads' className='w-full text-light-1'>
//             {/* @ts-ignore */}
//             <ThreadsTab
//               currentUserId={user.id}
//               accountId={communityDetails._id}
//               accountType='Community'
//             />
//           </TabsContent>

//           <TabsContent value='members' className='mt-9 w-full text-light-1'>
//             <section className='mt-9 flex flex-col gap-10'>
//               {communityDetails.members.map((member: any) => (
//                 <UserCard
//                   key={member.id}
//                   id={member.id}
//                   name={member.name}
//                   username={member.username}
//                   imgUrl={member.image}
//                   personType='User'
//                 />
//               ))}
//             </section>
//           </TabsContent>

//           <TabsContent value='requests' className='w-full text-light-1'>
//             {/* @ts-ignore */}
//             <ThreadsTab
//               currentUserId={user.id}
//               accountId={communityDetails._id}
//               accountType='Community'
//             />
//           </TabsContent>
//         </Tabs>
//       </div>
//     </section>
//   );
// }

// export default Page;








//D:\vamshi krishna\Projects\threads_app\threads_app-master\app\(root)\communities\[id]\page.tsx
// app/(root)/communities/[id]/page.tsx
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { fetchCommunityDetails } from "@/lib/actions/community.actions";
import { fetchUser } from "@/lib/actions/user.actions";
import ProfileHeader from "@/components/shared/ProfileHeader";
import ThreadsTab from "@/components/shared/ThreadsTab";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { communityTabs } from "@/constants";
import Image from "next/image";
import UserCard from "@/components/cards/UserCard";

type CommunityPageProps = {
  params: { id: string };
};

async function Page({ params }: CommunityPageProps) {
  const { id } = params;

  const user = await currentUser();
  if (!user) return null;

  const userInfo = await fetchUser(user.id);
  if (!userInfo?.onboarded) redirect("/onboarding");

  const communityDetails = await fetchCommunityDetails(id);

  // ✅ VERY IMPORTANT SAFETY CHECK
  if (!communityDetails) redirect("/communities");

  const likes = Array.isArray(communityDetails.likes)
    ? communityDetails.likes
    : [];

  const isLiked = likes.includes(user.id);
  const likeCount = likes.length;

  return (
    <section>
      <ProfileHeader
        accountId={communityDetails.id}
        authUserId={user.id}
        name={communityDetails.name}
        username={communityDetails.username}
        imgUrl={communityDetails.image}
        bio={communityDetails.bio}
        type="Community"
      />

      <div className="mt-9">
        <Tabs defaultValue="threads" className="w-full">
          <TabsList className="tab">
            {communityTabs.map((tab) => (
              <TabsTrigger key={tab.label} value={tab.value} className="tab">
                <Image
                  src={tab.icon}
                  alt={tab.label}
                  width={24}
                  height={24}
                  className="object-contain"
                />
                <p className="max-sm:hidden">{tab.label}</p>

                {tab.label === "Threads" && (
                  <p className="ml-1 rounded-sm bg-light-4 px-2 py-1 !text-tiny-medium text-light-2">
                    {communityDetails.threads.length}
                  </p>
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="threads" className="w-full text-light-1">
            <ThreadsTab
              currentUserId={user.id}
              accountId={communityDetails._id}
              accountType="Community"
            />
          </TabsContent>

          <TabsContent value="members" className="mt-9 w-full text-light-1">
            <section className="mt-9 flex flex-col gap-10">
              {communityDetails.members.map((member: any) => (
                <UserCard
                  key={member.id}
                  id={member.id}
                  name={member.name}
                  username={member.username}
                  imgUrl={member.image}
                  personType="User"
                />
              ))}
            </section>
          </TabsContent>

          <TabsContent value="requests" className="w-full text-light-1">
            <ThreadsTab
              currentUserId={user.id}
              accountId={communityDetails._id}
              accountType="Community"
            />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

export default Page;
