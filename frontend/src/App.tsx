import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import MenuView from './pages/MenuView';
import GameView from './game/GameView';
import LobbyView from './multiplayer/LobbyView';
import ShopView from './shop/ShopView';
import ResultsView from './game/ResultsView';
import WeirdLayout from './components/WeirdLayout';

// Root route with layout
const rootRoute = createRootRoute({
  component: () => (
    <WeirdLayout>
      <Outlet />
    </WeirdLayout>
  ),
});

// Define routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: MenuView,
});

const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/game',
  component: GameView,
});

const lobbyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/lobby',
  component: LobbyView,
});

const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/shop',
  component: ShopView,
});

const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/results',
  component: ResultsView,
});

// Create route tree
const routeTree = rootRoute.addChildren([indexRoute, gameRoute, lobbyRoute, shopRoute, resultsRoute]);

// Create router
const router = createRouter({ routeTree });

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
