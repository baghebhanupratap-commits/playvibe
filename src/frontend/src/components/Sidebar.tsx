import { cn } from "@/lib/utils";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Bookmark, Flame, Home, ListMusic, Settings } from "lucide-react";
import { toast } from "sonner";

interface NavItem {
  label: string;
  icon: React.ElementType;
  to: string;
  exact?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", icon: Home, to: "/", exact: true },
  { label: "Trending", icon: Flame, to: "/trending" },
  { label: "My Playlists", icon: ListMusic, to: "/playlists" },
  { label: "Saved", icon: Bookmark, to: "/saved" },
];

export function Sidebar() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  function isActive(item: NavItem) {
    return item.exact ? pathname === item.to : pathname.startsWith(item.to);
  }

  return (
    <aside
      className="hidden lg:flex flex-col w-56 shrink-0 bg-card border-r border-border h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto"
      data-ocid="sidebar"
    >
      <nav className="flex-1 p-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item);
          return (
            <button
              type="button"
              key={item.to}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-smooth text-left",
                active
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
              onClick={() => navigate({ to: item.to })}
              aria-current={active ? "page" : undefined}
              data-ocid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <item.icon
                className={cn("h-5 w-5 shrink-0", active && "text-primary")}
              />
              {item.label}
              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
          onClick={() => toast.info("Settings coming soon")}
          data-ocid="nav-settings"
        >
          <Settings className="h-5 w-5 shrink-0" />
          Settings
        </button>
      </div>
    </aside>
  );
}

// ─── Mobile bottom nav ─────────────────────────────────────────────────────

export function BottomNav() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  function isActive(item: NavItem) {
    return item.exact ? pathname === item.to : pathname.startsWith(item.to);
  }

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center bg-card border-t border-border"
      data-ocid="bottom-nav"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(item);
        return (
          <button
            type="button"
            key={item.to}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-smooth",
              active ? "text-primary" : "text-muted-foreground",
            )}
            onClick={() => navigate({ to: item.to })}
            aria-current={active ? "page" : undefined}
            aria-label={item.label}
            data-ocid={`bottom-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
