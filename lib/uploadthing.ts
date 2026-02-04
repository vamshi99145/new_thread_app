//D:\vamshi krishna\Projects\threads_app\threads_app-master\lib\uploadthing.ts

// import { generateReactHelpers } from "@uploadthing/react/hooks";
 
// import type { OurFileRouter } from "@/app/api/uploadthing/core";
 
// export const { useUploadThing, uploadFiles } =
//   generateReactHelpers<OurFileRouter>();

// Resource: https://docs.uploadthing.com/api-reference/react#generatereacthelpers
// Copy paste (be careful with imports)

import { generateReactHelpers } from "@uploadthing/react";

import type { OurFileRouter } from "@/app/api/uploadthing/core";

export const { useUploadThing, uploadFiles } =
  generateReactHelpers<OurFileRouter>();