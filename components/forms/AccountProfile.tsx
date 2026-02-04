//D:\vamshi krishna\Projects\threads_app\threads_app-master\components\forms\AccountProfile.tsx

// "use client";

// import * as z from "zod";
// import Image from "next/image";
// import { useForm } from "react-hook-form";
// import { usePathname, useRouter } from "next/navigation";
// import { ChangeEvent, useState } from "react";
// import { zodResolver } from "@hookform/resolvers/zod";

// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";

// import { useUploadThing } from "@/lib/uploadthing";
// import { isBase64Image } from "@/lib/utils";

// import { UserValidation } from "@/lib/validations/user";
// import { updateUser } from "@/lib/actions/user.actions";
// // import { updateUser } from "@/lib/actions/user.action";

// interface Props {
//   user: {
//     id: string;
//     objectId: string;
//     username: string;
//     name: string;
//     bio: string;
//     image: string;
//   };
//   btnTitle: string;
// }

// const AccountProfile = ({ user, btnTitle }: Props) => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const { startUpload } = useUploadThing("media");

//   const [files, setFiles] = useState<File[]>([]);

//   const form = useForm<z.infer<typeof UserValidation>>({
//     resolver: zodResolver(UserValidation),
//     defaultValues: {
//       profile_photo: user?.image ? user.image : "",
//       name: user?.name ? user.name : "",
//       username: user?.username ? user.username : "",
//       bio: user?.bio ? user.bio : "",
//     },


//   });

//   const onSubmit = async (values: z.infer<typeof UserValidation>) => {
//     const blob = values.profile_photo;

//     const hasImageChanged = isBase64Image(blob);
//     if (hasImageChanged) {
//       const imgRes = await startUpload(files);

//       if (imgRes && imgRes[0].fileUrl) {
//         values.profile_photo = imgRes[0].fileUrl;
//       }
//     }

//     await updateUser(
//       {
//         username: values.username,
//         name: values.name,
//         bio: values.bio,
//         image: values.profile_photo,
//         userId: user.id,
//         path: pathname,
//       }
//     );

//     if (pathname === "/profile/edit") {
//       router.back();
//     } else {
//       router.push("/");
//     }
//   };

//   const handleImage = (
//     e: ChangeEvent<HTMLInputElement>,
//     fieldChange: (value: string) => void
//   ) => {
//     e.preventDefault();

//     const fileReader = new FileReader();

//     if (e.target.files && e.target.files.length > 0) {
//       const file = e.target.files[0];
//       setFiles(Array.from(e.target.files));

//       if (!file.type.includes("image")) return;

//       fileReader.onload = async (event) => {
//         const imageDataUrl = event.target?.result?.toString() || "";
//         fieldChange(imageDataUrl);
//       };

//       fileReader.readAsDataURL(file);
//     }
//   };

//   return (
//     <Form {...form}>
//       <form
//         className='flex flex-col justify-start gap-10'
//         onSubmit={form.handleSubmit(onSubmit)}
//       >
//         <FormField
//           control={form.control}
//           name='profile_photo'
//           render={({ field }) => (
//             <FormItem className='flex items-center gap-4'>
//               <FormLabel className='account-form_image-label'>
//                 {field.value ? (
//                   <Image
//                     src={field.value}
//                     alt='profile_icon'
//                     width={96}
//                     height={96}
//                     priority
//                     className='rounded-full object-contain'
//                   />
//                 ) : (
//                   <Image
//                     src='/assets/profile.svg'
//                     alt='profile_icon'
//                     width={24}
//                     height={24}
//                     className='object-contain'
//                   />
//                 )}
//               </FormLabel>
//               <FormControl className='flex-1 text-base-semibold text-gray-200'>
//                 <Input
//                   type='file'
//                   accept='image/*'
//                   placeholder='Add profile photo'
//                   className='account-form_image-input'
//                   onChange={(e) => handleImage(e, field.onChange)}
//                 />
//               </FormControl>
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name='name'
//           render={({ field }) => (
//             <FormItem className='flex w-full flex-col gap-3'>
//               <FormLabel className='text-base-semibold text-light-2'>
//                 Name
//               </FormLabel>
//               <FormControl>
//                 <Input
//                   type='text'
//                   className='account-form_input no-focus'
//                   {...field}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name='username'
//           render={({ field }) => (
//             <FormItem className='flex w-full flex-col gap-3'>
//               <FormLabel className='text-base-semibold text-light-2'>
//                 Username
//               </FormLabel>
//               <FormControl>
//                 <Input
//                   type='text'
//                   className='account-form_input no-focus'
//                   {...field}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name='bio'
//           render={({ field }) => (
//             <FormItem className='flex w-full flex-col gap-3'>
//               <FormLabel className='text-base-semibold text-light-2'>
//                 Bio
//               </FormLabel>
//               <FormControl>
//                 <Textarea
//                   rows={10}
//                   className='account-form_input no-focus'
//                   {...field}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <Button type='submit' className='bg-primary-500'>
//           {btnTitle}
//         </Button>
//       </form>
//     </Form>
//   );
// };

// export default AccountProfile;









//D:\vamshi krishna\Projects\threads_app\threads_app-master\components\forms\AccountProfile.tsx
// "use client";

// import * as z from "zod";
// import Image from "next/image";
// import { useForm } from "react-hook-form";
// import { usePathname, useRouter } from "next/navigation";
// import { ChangeEvent, useState } from "react";
// import { zodResolver } from "@hookform/resolvers/zod";

// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";

// import { useUploadThing } from "@/lib/uploadthing";
// import { isBase64Image } from "@/lib/utils";

// import { UserValidation } from "@/lib/validations/user";
// import { updateUser } from "@/lib/actions/user.actions";

// interface Props {
//   user: {
//     id: string;
//     objectId: string;
//     username: string;
//     name: string;
//     bio: string;
//     image: string;
//   };
//   btnTitle: string;
// }

// const AccountProfile = ({ user, btnTitle }: Props) => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const { startUpload } = useUploadThing("media");

//   const [files, setFiles] = useState<File[]>([]);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const form = useForm<z.infer<typeof UserValidation>>({
//     resolver: zodResolver(UserValidation),
//     defaultValues: {
//       profile_photo: user?.image ? user.image : "",
//       name: user?.name ? user.name : "",
//       username: user?.username ? user.username : "",
//       bio: user?.bio ? user.bio : "",
//     },
//   });

//   const onSubmit = async (values: z.infer<typeof UserValidation>) => {
//     setIsSubmitting(true);

//     try {
//       const blob = values.profile_photo;
//       const hasImageChanged = isBase64Image(blob);
      
//       if (hasImageChanged) {
//         const imgRes = await startUpload(files);
//         if (imgRes && imgRes[0].fileUrl) {
//           values.profile_photo = imgRes[0].fileUrl;
//         }
//       }

//       await updateUser({
//         username: values.username,
//         name: values.name,
//         bio: values.bio,
//         image: values.profile_photo,
//         userId: user.id,
//         path: pathname,
//       });

//       if (pathname === "/profile/edit") {
//         router.back();
//       } else {
//         router.push("/");
//       }
//     } catch (error) {
//       console.error("Error updating profile:", error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleImage = (
//     e: ChangeEvent<HTMLInputElement>,
//     fieldChange: (value: string) => void
//   ) => {
//     e.preventDefault();

//     const fileReader = new FileReader();

//     if (e.target.files && e.target.files.length > 0) {
//       const file = e.target.files[0];
//       setFiles(Array.from(e.target.files));

//       if (!file.type.includes("image")) return;

//       fileReader.onload = async (event) => {
//         const imageDataUrl = event.target?.result?.toString() || "";
//         fieldChange(imageDataUrl);
//       };

//       fileReader.readAsDataURL(file);
//     }
//   };

//   return (
//     <Form {...form}>
//       <form
//         className='flex flex-col justify-start gap-8'
//         onSubmit={form.handleSubmit(onSubmit)}
//       >
//         {/* Profile Photo Section */}
//         <div className="relative group rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-8 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300">
//           <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
//           <FormField
//             control={form.control}
//             name='profile_photo'
//             render={({ field }) => (
//               <FormItem className='relative flex flex-col items-center gap-6'>
//                 <FormLabel className='relative group/upload cursor-pointer'>
//                   {/* Avatar container */}
//                   <div className="relative">
//                     <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-lg opacity-0 group-hover/upload:opacity-100 transition-opacity duration-300" />
//                     <div className='relative h-32 w-32 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[3px] transition-transform duration-300 group-hover/upload:scale-105'>
//                       <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
//                         {field.value ? (
//                           <Image
//                             src={field.value}
//                             alt='profile'
//                             width={128}
//                             height={128}
//                             priority
//                             className='rounded-full object-cover w-full h-full'
//                           />
//                         ) : (
//                           <div className="w-full h-full flex items-center justify-center">
//                             <svg
//                               width="48"
//                               height="48"
//                               viewBox="0 0 24 24"
//                               fill="none"
//                               className="text-gray-1"
//                             >
//                               <path
//                                 d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"
//                                 stroke="currentColor"
//                                 strokeWidth="2"
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                               />
//                             </svg>
//                           </div>
//                         )}
//                       </div>
//                     </div>
                    
//                     {/* Upload icon overlay */}
//                     <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover/upload:opacity-100 transition-opacity duration-300">
//                       <svg
//                         width="32"
//                         height="32"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         className="text-white"
//                       >
//                         <path
//                           d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         />
//                       </svg>
//                     </div>
//                   </div>
//                 </FormLabel>

//                 <div className="text-center">
//                   <p className="text-base-semibold text-light-1 mb-1">Profile Photo</p>
//                   <p className="text-small-regular text-gray-1">
//                     Click to upload a new photo
//                   </p>
//                 </div>

//                 <FormControl className='hidden'>
//                   <Input
//                     type='file'
//                     accept='image/*'
//                     placeholder='Add profile photo'
//                     onChange={(e) => handleImage(e, field.onChange)}
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//         </div>

//         {/* Form Fields Card */}
//         <div className="relative group rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-8 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300">
//           <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
//           <div className="relative space-y-6">
//             {/* Name Field */}
//             <FormField
//               control={form.control}
//               name='name'
//               render={({ field }) => (
//                 <FormItem className='flex w-full flex-col gap-3'>
//                   <FormLabel className='text-base-semibold text-light-1 flex items-center gap-2'>
//                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-500">
//                       <path
//                         d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       />
//                     </svg>
//                     Name
//                   </FormLabel>
//                   <FormControl>
//                     <Input
//                       type='text'
//                       placeholder='Enter your name'
//                       className='border-2 border-dark-4/50 bg-dark-3/50 text-light-1 rounded-xl px-4 py-3 focus:border-primary-500/50 focus:bg-dark-3 transition-all duration-300 placeholder:text-gray-1'
//                       {...field}
//                     />
//                   </FormControl>
//                   <FormMessage className="text-red-400" />
//                 </FormItem>
//               )}
//             />

//             {/* Username Field */}
//             <FormField
//               control={form.control}
//               name='username'
//               render={({ field }) => (
//                 <FormItem className='flex w-full flex-col gap-3'>
//                   <FormLabel className='text-base-semibold text-light-1 flex items-center gap-2'>
//                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-500">
//                       <path
//                         d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M8.5 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       />
//                     </svg>
//                     Username
//                   </FormLabel>
//                   <FormControl>
//                     <Input
//                       type='text'
//                       placeholder='Choose a username'
//                       className='border-2 border-dark-4/50 bg-dark-3/50 text-light-1 rounded-xl px-4 py-3 focus:border-primary-500/50 focus:bg-dark-3 transition-all duration-300 placeholder:text-gray-1'
//                       {...field}
//                     />
//                   </FormControl>
//                   <FormMessage className="text-red-400" />
//                 </FormItem>
//               )}
//             />

//             {/* Bio Field */}
//             <FormField
//               control={form.control}
//               name='bio'
//               render={({ field }) => (
//                 <FormItem className='flex w-full flex-col gap-3'>
//                   <FormLabel className='text-base-semibold text-light-1 flex items-center gap-2'>
//                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-500">
//                       <path
//                         d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       />
//                     </svg>
//                     Bio
//                   </FormLabel>
//                   <FormControl>
//                     <Textarea
//                       rows={8}
//                       placeholder='Tell us about yourself...'
//                       className='resize-none border-2 border-dark-4/50 bg-dark-3/50 text-light-1 rounded-xl px-4 py-3 focus:border-primary-500/50 focus:bg-dark-3 transition-all duration-300 placeholder:text-gray-1'
//                       {...field}
//                     />
//                   </FormControl>
//                   <FormMessage className="text-red-400" />
//                 </FormItem>
//               )}
//             />
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex items-center gap-4">
//           <Button
//             type="button"
//             onClick={() => router.back()}
//             className="flex-1 px-8 py-3 rounded-xl bg-dark-3 hover:bg-dark-4 text-light-2 font-semibold transition-all duration-300 border border-dark-4/50 hover:border-dark-4"
//           >
//             Cancel
//           </Button>

//           <Button
//             type='submit'
//             disabled={isSubmitting}
//             className='flex-1 relative px-8 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
//           >
//             {isSubmitting ? (
//               <span className="flex items-center gap-2">
//                 <svg
//                   className="animate-spin h-5 w-5"
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                 >
//                   <circle
//                     className="opacity-25"
//                     cx="12"
//                     cy="12"
//                     r="10"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                   />
//                   <path
//                     className="opacity-75"
//                     fill="currentColor"
//                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                   />
//                 </svg>
//                 Saving...
//               </span>
//             ) : (
//               btnTitle
//             )}
//           </Button>
//         </div>
//       </form>
//     </Form>
//   );
// };

// export default AccountProfile;












"use client";

import * as z from "zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { usePathname, useRouter } from "next/navigation";
import { ChangeEvent, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import { useUploadThing } from "@/lib/uploadthing";
import { isBase64Image } from "@/lib/utils";

import { UserValidation } from "@/lib/validations/user";
import { updateUser } from "@/lib/actions/user.actions";

interface Props {
  user: {
    id: string;
    objectId: string;
    username: string;
    name: string;
    bio: string;
    image: string;
  };
  btnTitle: string;
}

const AccountProfile = ({ user, btnTitle }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const { startUpload } = useUploadThing("media");

  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof UserValidation>>({
    resolver: zodResolver(UserValidation),
    defaultValues: {
      profile_photo: user?.image ? user.image : "",
      name: user?.name ? user.name : "",
      username: user?.username ? user.username : "",
      bio: user?.bio ? user.bio : "",
    },
  });

  const onSubmit = async (values: z.infer<typeof UserValidation>) => {
    setIsSubmitting(true);

    try {
      const blob = values.profile_photo;
      const hasImageChanged = isBase64Image(blob);
      
      if (hasImageChanged) {
        const imgRes = await startUpload(files);
        // ✅ Fixed: Use 'url' instead of 'fileUrl'
        if (imgRes && imgRes[0]?.url) {
          values.profile_photo = imgRes[0].url;
        }
      }

      await updateUser({
        username: values.username,
        name: values.name,
        bio: values.bio,
        image: values.profile_photo,
        userId: user.id,
        path: pathname,
      });

      if (pathname === "/profile/edit") {
        router.back();
      } else {
        router.push("/");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImage = (
    e: ChangeEvent<HTMLInputElement>,
    fieldChange: (value: string) => void
  ) => {
    e.preventDefault();

    const fileReader = new FileReader();

    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFiles(Array.from(e.target.files));

      if (!file.type.includes("image")) return;

      fileReader.onload = async (event) => {
        const imageDataUrl = event.target?.result?.toString() || "";
        fieldChange(imageDataUrl);
      };

      fileReader.readAsDataURL(file);
    }
  };

  return (
    <Form {...form}>
      <form
        className='flex flex-col justify-start gap-8'
        onSubmit={form.handleSubmit(onSubmit)}
      >
        {/* Profile Photo Section */}
        <div className="relative group rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-8 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <FormField
            control={form.control}
            name='profile_photo'
            render={({ field }) => (
              <FormItem className='relative flex flex-col items-center gap-6'>
                <FormLabel className='relative group/upload cursor-pointer'>
                  {/* Avatar container */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-lg opacity-0 group-hover/upload:opacity-100 transition-opacity duration-300" />
                    <div className='relative h-32 w-32 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[3px] transition-transform duration-300 group-hover/upload:scale-105'>
                      <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
                        {field.value ? (
                          <Image
                            src={field.value}
                            alt='profile'
                            width={128}
                            height={128}
                            priority
                            className='rounded-full object-cover w-full h-full'
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <svg
                              width="48"
                              height="48"
                              viewBox="0 0 24 24"
                              fill="none"
                              className="text-gray-1"
                            >
                              <path
                                d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Upload icon overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover/upload:opacity-100 transition-opacity duration-300">
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-white"
                      >
                        <path
                          d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </FormLabel>

                <div className="text-center">
                  <p className="text-base-semibold text-light-1 mb-1">Profile Photo</p>
                  <p className="text-small-regular text-gray-1">
                    Click to upload a new photo
                  </p>
                </div>

                <FormControl className='hidden'>
                  <Input
                    type='file'
                    accept='image/*'
                    placeholder='Add profile photo'
                    onChange={(e) => handleImage(e, field.onChange)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Form Fields Card */}
        <div className="relative group rounded-2xl bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-8 border border-dark-4/30 hover:border-dark-4/60 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <div className="relative space-y-6">
            {/* Name Field */}
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem className='flex w-full flex-col gap-3'>
                  <FormLabel className='text-base-semibold text-light-1 flex items-center gap-2'>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-500">
                      <path
                        d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      type='text'
                      placeholder='Enter your name'
                      className='border-2 border-dark-4/50 bg-dark-3/50 text-light-1 rounded-xl px-4 py-3 focus:border-primary-500/50 focus:bg-dark-3 transition-all duration-300 placeholder:text-gray-1'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />

            {/* Username Field */}
            <FormField
              control={form.control}
              name='username'
              render={({ field }) => (
                <FormItem className='flex w-full flex-col gap-3'>
                  <FormLabel className='text-base-semibold text-light-1 flex items-center gap-2'>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-500">
                      <path
                        d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M8.5 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Username
                  </FormLabel>
                  <FormControl>
                    <Input
                      type='text'
                      placeholder='Choose a username'
                      className='border-2 border-dark-4/50 bg-dark-3/50 text-light-1 rounded-xl px-4 py-3 focus:border-primary-500/50 focus:bg-dark-3 transition-all duration-300 placeholder:text-gray-1'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />

            {/* Bio Field */}
            <FormField
              control={form.control}
              name='bio'
              render={({ field }) => (
                <FormItem className='flex w-full flex-col gap-3'>
                  <FormLabel className='text-base-semibold text-light-1 flex items-center gap-2'>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-500">
                      <path
                        d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Bio
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      rows={8}
                      placeholder='Tell us about yourself...'
                      className='resize-none border-2 border-dark-4/50 bg-dark-3/50 text-light-1 rounded-xl px-4 py-3 focus:border-primary-500/50 focus:bg-dark-3 transition-all duration-300 placeholder:text-gray-1'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <Button
            type="button"
            onClick={() => router.back()}
            className="flex-1 px-8 py-3 rounded-xl bg-dark-3 hover:bg-dark-4 text-light-2 font-semibold transition-all duration-300 border border-dark-4/50 hover:border-dark-4"
          >
            Cancel
          </Button>

          <Button
            type='submit'
            disabled={isSubmitting}
            className='flex-1 relative px-8 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {isSubmitting ? (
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
                Saving...
              </span>
            ) : (
              btnTitle
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default AccountProfile;