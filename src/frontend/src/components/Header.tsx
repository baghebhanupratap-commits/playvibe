import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useNavigate } from "@tanstack/react-router";
import { Bell, List, LogIn, LogOut, Plus, Search, User, X } from "lucide-react";
import { useRef, useState } from "react";
import { useAuth } from "../hooks/use-auth";
import { useUnreadCount } from "../hooks/useQueries";
import { NotificationsPanel } from "./NotificationsPanel";
import { UserAvatar } from "./UserAvatar";

export function Header() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoggingIn, login, logout, principalId } =
    useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [_searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const { data: unreadCount = 0 } = useUnreadCount();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: "/trending", search: { q: searchQuery } });
    }
  }

  const displayName = principalId
    ? `${principalId.slice(0, 5)}...${principalId.slice(-4)}`
    : "You";

  return (
    <header
      className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b border-border bg-card px-4 lg:px-6 shadow-card"
      data-ocid="header"
    >
      {/* Logo */}
      <button
        type="button"
        className="flex items-center gap-2 font-display font-bold text-xl shrink-0 transition-smooth hover:opacity-80"
        onClick={() => navigate({ to: "/" })}
        aria-label="PlayVibe home"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-accent text-accent-foreground text-sm font-bold">
          PV
        </span>
        <span className="hidden sm:block text-foreground">
          Play<span className="text-primary">Vibe</span>
        </span>
      </button>

      {/* Search */}
      <form className="flex flex-1 max-w-xl mx-auto" onSubmit={handleSearch}>
        <div className="relative flex w-full items-center">
          <Search className="absolute left-3 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            type="search"
            placeholder="Search playlists, artists..."
            className="pl-9 pr-8 bg-muted border-transparent focus:border-primary focus:bg-background transition-smooth"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            aria-label="Search playlists"
            data-ocid="search-input"
          />
          {searchQuery && (
            <button
              type="button"
              className="absolute right-3 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => {
                setSearchQuery("");
                setSearchFocused(false);
              }}
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </form>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        {isAuthenticated ? (
          <>
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:flex gap-1.5 border-primary/30 hover:border-primary text-primary hover:bg-primary/10 transition-smooth"
              onClick={() => navigate({ to: "/create" })}
              data-ocid="create-playlist-btn"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden md:inline">Create</span>
            </Button>

            {/* Notifications bell */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
                data-ocid="notifications-bell"
              >
                <Bell className="h-5 w-5 text-foreground" />
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground leading-none">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>
              <NotificationsPanel
                open={notifOpen}
                onClose={() => setNotifOpen(false)}
              />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-full ring-2 ring-transparent hover:ring-primary/50 transition-smooth focus-visible:outline-none focus-visible:ring-primary"
                  aria-label="User menu"
                  data-ocid="user-menu-trigger"
                >
                  <UserAvatar displayName={displayName} online />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem
                  onClick={() =>
                    navigate({ to: `/profile/${principalId ?? "me"}` })
                  }
                  data-ocid="profile-menu-item"
                >
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => navigate({ to: "/playlists" })}
                  data-ocid="my-playlists-menu-item"
                >
                  <List className="mr-2 h-4 w-4" />
                  My Playlists
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={logout}
                  className="text-destructive focus:text-destructive"
                  data-ocid="logout-menu-item"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="gap-2 gradient-primary hover:opacity-90 transition-smooth"
            data-ocid="login-btn"
          >
            <LogIn className="h-4 w-4" />
            <span>{isLoggingIn ? "Connecting..." : "Sign in"}</span>
          </Button>
        )}
      </div>
    </header>
  );
}
