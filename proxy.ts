import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isWorkspace = createRouteMatcher(["/workspace", "/workspace/(.*)"]);

export default clerkMiddleware(
  async (auth, request) => {
    if (!isWorkspace(request)) return;

    const { userId, redirectToSignIn } = await auth();
    if (!userId) return redirectToSignIn();
  },
  {
    signInUrl: "/sign-in",
    organizationSyncOptions: { organizationPatterns: ["/workspace/:id"] },
  },
);

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
