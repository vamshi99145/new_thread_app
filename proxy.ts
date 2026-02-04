import { clerkMiddleware } from "@clerk/nextjs/server";

const publicRoutes = ["/", "/api/webhook/clerk"];

export default clerkMiddleware((auth, req) => {
  if (publicRoutes.includes(req.nextUrl.pathname)) {
    return;
  }
  
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)"],
};
