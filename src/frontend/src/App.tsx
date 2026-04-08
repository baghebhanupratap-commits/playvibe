import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import { LoadingSpinner } from "./components/LoadingSpinner";

const HomePage = lazy(() => import("./pages/Home"));
const TrendingPage = lazy(() => import("./pages/Trending"));
const MyPlaylistsPage = lazy(() => import("./pages/MyPlaylists"));
const SavedPage = lazy(() => import("./pages/Saved"));
const PlaylistDetailPage = lazy(() => import("./pages/PlaylistDetail"));
const ProfilePage = lazy(() => import("./pages/Profile"));
const CreatePlaylistPage = lazy(() => import("./pages/CreatePlaylist"));
const AcceptInvitePage = lazy(() => import("./pages/AcceptInvitePage"));

function PageLoader() {
  return (
    <div className="flex h-[60vh] items-center justify-center">
      <LoadingSpinner size="lg" label="Loading..." />
    </div>
  );
}

const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const trendingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/trending",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TrendingPage />
    </Suspense>
  ),
});

const playlistsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/playlists",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <MyPlaylistsPage />
    </Suspense>
  ),
});

const savedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/saved",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SavedPage />
    </Suspense>
  ),
});

const playlistDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/playlist/$id",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <PlaylistDetailPage />
    </Suspense>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/$id",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProfilePage />
    </Suspense>
  ),
});

const createRoute_ = createRoute({
  getParentRoute: () => rootRoute,
  path: "/create",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CreatePlaylistPage />
    </Suspense>
  ),
});

const acceptInviteRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/accept-invite/$inviteCode",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AcceptInvitePage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  trendingRoute,
  playlistsRoute,
  savedRoute,
  playlistDetailRoute,
  profileRoute,
  createRoute_,
  acceptInviteRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
