//D:\vamshi krishna\Projects\threads_app\threads_app-master\app\(root)\profile\[id]\page.tsx



// app/(root)/profile/[id]/page.tsx
import Image from "next/image";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { profileTabs } from "@/constants";
import ThreadsTab from "@/components/shared/ThreadsTab";
import ProfileHeader from "@/components/shared/ProfileHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetchUser, getActivity } from "@/lib/actions/user.actions";
import RepliesTab from "@/components/shared/RepliesTab";

type PageProps = {
  params: Promise<{ id: string }>;
};

async function Page({ params }: PageProps) {
  // ✅ Await params to unwrap the Promise
  const { id } = await params;
  
  console.log("Profile ID from params:", id);

  const user = await currentUser();
  if (!user) return null;

  const userInfo = await fetchUser(id);
  if (!userInfo?.onboarded) redirect("/onboarding");
  
  const activity = await getActivity(id);
  const replies = activity.filter((item: any) => item.type === "comment");

  return (
    <section>
      <ProfileHeader
        accountId={userInfo.id}
        authUserId={user.id}
        name={userInfo.name}
        username={userInfo.username}
        imgUrl={userInfo.image}
        bio={userInfo.bio}
      />

      <div className='mt-9'>
        <Tabs defaultValue='threads' className='w-full'>
          <TabsList className='tab'>
            {profileTabs.map((tab) => (
              <TabsTrigger key={tab.label} value={tab.value} className='tab'>
                <Image
                  src={tab.icon}
                  alt={tab.label}
                  width={24}
                  height={24}
                  className='object-contain'
                />
                <p className='max-sm:hidden'>{tab.label}</p>

                {tab.label === "Threads" && (
                  <p className='ml-1 rounded-sm bg-light-4 px-2 py-1 !text-tiny-medium text-light-2'>
                    {userInfo.threads.length}
                  </p>
                )}

                {tab.label === "Replies" && replies.length > 0 && (
                  <p className='ml-1 rounded-sm bg-primary-500/20 px-2 py-1 !text-tiny-medium text-primary-500 border border-primary-500/30'>
                    {replies.length}
                  </p>
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          {profileTabs.map((tab) => (
            <TabsContent
              key={`content-${tab.label}`}
              value={tab.value}
              className='w-full text-light-1'
            >
              {tab.value === "threads" ? (
                <ThreadsTab
                  currentUserId={user.id}
                  accountId={userInfo.id}
                  accountType='User'
                />
              ) : tab.value === "replies" ? (
                <RepliesTab
                  replies={replies}
                  currentUserId={user.id}
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-20">
                  <p className="text-gray-1">Coming soon...</p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

export default Page;