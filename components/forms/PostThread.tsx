// //D:\vamshi krishna\Projects\threads_app\threads_app-master\components\forms\PostThread.tsx

// "use client";

// import * as z from "zod";
// import { useForm } from "react-hook-form";

// import { zodResolver } from "@hookform/resolvers/zod";
// import { usePathname, useRouter } from "next/navigation";

// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";

// import { ThreadValidation } from "@/lib/validations/thread";
// import { createThread } from "@/lib/actions/thread.actions";
// import { useOrganization } from "@clerk/nextjs";

// interface Props {
//   userId: string;
// }

// function PostThread({ userId }: Props) {
//   const router = useRouter();
//   const pathname = usePathname();

//   const { organization } = useOrganization();

//   const form = useForm<z.infer<typeof ThreadValidation>>({
//     resolver: zodResolver(ThreadValidation),
//     defaultValues: {
//       thread: "",
//       accountId: userId,
//     },
//   });

//   const onSubmit = async (values: z.infer<typeof ThreadValidation>) => {

//     await createThread({
//       text: values.thread,
//       author: userId,
//       communityId: organization ? organization.id : null,
//       path: pathname,
//     });

//     router.push("/");
//   };

//   return (
//     <Form {...form}>
//       <form
//         className='mt-10 flex flex-col justify-start gap-10'
//         onSubmit={form.handleSubmit(onSubmit)}
//       >
//         <FormField
//           control={form.control}
//           name='thread'
//           render={({ field }) => (
//             <FormItem className='flex w-full flex-col gap-3'>
//               <FormLabel className='text-base-semibold text-light-2'>
//                 Content
//               </FormLabel>
//               <FormControl className='no-focus border border-dark-4 bg-dark-3 text-light-1'>
//                 <Textarea rows={15} {...field} />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <Button type='submit' className='bg-primary-500'>
//           Post Thread
//         </Button>
//       </form>
//     </Form>
//   );
// }

// export default PostThread;



"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ThreadValidation } from "@/lib/validations/thread";
import { createThread } from "@/lib/actions/thread.actions";
import { useOrganization } from "@clerk/nextjs";

interface Props {
  userId: string;
  userImage?: string;
}

function PostThread({ userId, userImage }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { organization } = useOrganization();
  const [isPosting, setIsPosting] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const maxChars = 1000;

  const form = useForm<z.infer<typeof ThreadValidation>>({
    resolver: zodResolver(ThreadValidation),
    defaultValues: {
      thread: "",
      accountId: userId,
    },
  });

  const onSubmit = async (values: z.infer<typeof ThreadValidation>) => {
    setIsPosting(true);
    
    try {
      await createThread({
        text: values.thread,
        author: userId,
        communityId: organization ? organization.id : null,
        path: pathname,
      });

      // Success animation
      await new Promise((resolve) => setTimeout(resolve, 500));
      router.push("/");
    } catch (error) {
      console.error("Error posting thread:", error);
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <Form {...form}>
      <form
        className="relative flex flex-col gap-8"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        {/* Main Content Card */}
        <div className="relative group rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-8 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          <FormField
            control={form.control}
            name="thread"
            render={({ field }) => (
              <FormItem className="relative flex w-full flex-col gap-4">
                <FormLabel className="text-base-semibold text-light-1 flex items-center gap-2">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-primary-500"
                  >
                    <path
                      d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  What's on your mind?
                </FormLabel>

                <FormControl>
                  <div className="relative">
                    <Textarea
                      rows={12}
                      placeholder="Share your thoughts, ideas, or start a conversation..."
                      className="resize-none border-2 border-dark-4/50 bg-dark-3/50 text-light-1 rounded-xl p-4 focus:border-primary-500/50 focus:bg-dark-3 transition-all duration-300 placeholder:text-gray-1 text-base leading-relaxed"
                      {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        setCharCount(e.target.value.length);
                      }}
                      maxLength={maxChars}
                    />
                    
                    {/* Character counter */}
                    <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      <div
                        className={`text-xs font-semibold transition-colors ${
                          charCount > maxChars * 0.9
                            ? "text-red-400"
                            : charCount > maxChars * 0.7
                            ? "text-yellow-400"
                            : "text-gray-1"
                        }`}
                      >
                        {charCount}/{maxChars}
                      </div>
                      {charCount > 0 && (
                        <div className="w-12 h-1 bg-dark-4 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${
                              charCount > maxChars * 0.9
                                ? "bg-gradient-to-r from-red-500 to-red-400"
                                : charCount > maxChars * 0.7
                                ? "bg-gradient-to-r from-yellow-500 to-yellow-400"
                                : "bg-gradient-to-r from-primary-500 to-purple-500"
                            }`}
                            style={{ width: `${(charCount / maxChars) * 100}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />

          {/* Tips Section */}
          <div className="mt-6 p-4 rounded-xl bg-dark-3/30 border border-dark-4/20">
            <h4 className="text-small-semibold text-light-2 mb-2 flex items-center gap-2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="text-primary-500"
              >
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <path d="M12 16v-4M12 8h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Tips for great threads
            </h4>
            <ul className="space-y-1 text-subtle-medium text-gray-1">
              <li className="flex items-start gap-2">
                <span className="text-primary-500 mt-1">•</span>
                <span>Be respectful and constructive in your posts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary-500 mt-1">•</span>
                <span>Add relevant details to spark meaningful conversations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary-500 mt-1">•</span>
                <span>Check your spelling and grammar before posting</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Community Badge (if in organization) */}
        {organization && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-primary-500/10 to-purple-500/10 border border-primary-500/20">
            <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center">
              <svg
                width="20"
                height="20"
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
            </div>
            <div>
              <p className="text-small-semibold text-light-1">
                Posting to {organization.name}
              </p>
              <p className="text-subtle-medium text-gray-1">
                This thread will be visible to all community members
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-4">
          <Button
            type="button"
            onClick={() => router.back()}
            className="flex-1 px-8 py-3 rounded-xl bg-dark-3 hover:bg-dark-4 text-light-2 font-semibold transition-all duration-300 border border-dark-4/50 hover:border-dark-4"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={isPosting || !form.formState.isValid}
            className="flex-1 relative px-8 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg group/button"
          >
            {isPosting ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Posting...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Post Thread
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="group-hover/button:translate-x-1 transition-transform duration-200"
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
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default PostThread;