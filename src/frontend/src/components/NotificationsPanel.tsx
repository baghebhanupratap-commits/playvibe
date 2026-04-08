import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Heart,
  UserPlus,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "../hooks/useQueries";
import type { Notification } from "../types";
import { UserAvatar } from "./UserAvatar";

function relativeTime(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function NotificationItem({
  notif,
  onRead,
}: {
  notif: Notification;
  onRead: (id: number) => void;
}) {
  const navigate = useNavigate();

  const isLike = notif.kind === "like";
  const fromName = notif.fromUser?.displayName ?? "Someone";
  const text = isLike
    ? `liked your playlist ${notif.playlistTitle ? `"${notif.playlistTitle}"` : ""}`
    : "started following you";

  function handleClick() {
    if (!notif.read) onRead(notif.id);
    if (isLike && notif.playlistId) {
      navigate({ to: `/playlist/${notif.playlistId}` });
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16 }}
      transition={{ duration: 0.2 }}
      className={`group relative flex items-start gap-3 px-4 py-3 transition-colors hover:bg-muted/40 cursor-pointer ${
        notif.read ? "opacity-60" : ""
      }`}
      onClick={handleClick}
      data-ocid={`notification-item-${notif.id}`}
    >
      {/* Unread dot */}
      {!notif.read && (
        <div className="absolute left-2 top-4 h-1.5 w-1.5 rounded-full bg-primary" />
      )}

      {/* Avatar */}
      <div className="relative shrink-0 mt-0.5">
        <UserAvatar
          displayName={notif.fromUser?.displayName ?? "?"}
          avatarUrl={notif.fromUser?.avatarUrl}
          size="sm"
        />
        {/* Action icon badge */}
        <div
          className={`absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full ${
            isLike ? "bg-destructive" : "bg-primary"
          }`}
        >
          {isLike ? (
            <Heart className="h-2.5 w-2.5 text-white" />
          ) : (
            <UserPlus className="h-2.5 w-2.5 text-white" />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <p className="text-sm text-foreground leading-snug">
          <span className="font-semibold">{fromName}</span>{" "}
          <span className="text-muted-foreground">{text}</span>
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {relativeTime(notif.timestamp)}
        </p>
      </div>

      {/* Mark read button */}
      {!notif.read && (
        <button
          type="button"
          className="shrink-0 mt-1 rounded-full p-1 text-muted-foreground opacity-0 group-hover:opacity-100 hover:bg-muted hover:text-foreground transition-all"
          onClick={(e) => {
            e.stopPropagation();
            onRead(notif.id);
          }}
          aria-label="Mark as read"
          data-ocid={`notification-read-${notif.id}`}
        >
          <Check className="h-3.5 w-3.5" />
        </button>
      )}
    </motion.div>
  );
}

interface NotificationsPanelProps {
  open: boolean;
  onClose: () => void;
}

export function NotificationsPanel({ open, onClose }: NotificationsPanelProps) {
  const { data: notifications = [], isLoading } = useNotifications();
  const markRead = useMarkNotificationRead();
  const markAll = useMarkAllNotificationsRead();

  const unread = notifications.filter((n) => !n.read).length;

  function handleMarkAll() {
    markAll.mutate();
  }

  function handleMarkRead(id: number) {
    markRead.mutate(id);
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-40"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.95, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 top-full z-50 mt-2 w-80 sm:w-96 overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
            aria-label="Notifications"
            data-ocid="notifications-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                <h3 className="font-display text-sm font-semibold text-foreground">
                  Notifications
                </h3>
                {unread > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
                    {unread}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {unread > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1.5 text-xs text-muted-foreground hover:text-foreground px-2"
                    onClick={handleMarkAll}
                    disabled={markAll.isPending}
                    data-ocid="mark-all-read-btn"
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    Mark all read
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={onClose}
                  aria-label="Close notifications"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Body */}
            <ScrollArea className="max-h-[400px]">
              {isLoading ? (
                <div className="space-y-0 py-2">
                  {["sk-a", "sk-b", "sk-c"].map((k) => (
                    <div key={k} className="flex items-start gap-3 px-4 py-3">
                      <Skeleton className="h-8 w-8 rounded-full shrink-0" />
                      <div className="flex-1 space-y-1.5">
                        <Skeleton className="h-3 w-full" />
                        <Skeleton className="h-3 w-2/3" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : notifications.length === 0 ? (
                <div
                  className="flex flex-col items-center gap-3 py-12 text-center"
                  data-ocid="notifications-empty"
                >
                  <BellOff className="h-10 w-10 text-muted-foreground/30" />
                  <p className="text-sm text-muted-foreground">
                    No notifications yet
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    Likes and follows will appear here
                  </p>
                </div>
              ) : (
                <div className="py-1">
                  <AnimatePresence initial={false}>
                    {notifications.map((notif, i) => (
                      <div key={notif.id}>
                        <NotificationItem
                          notif={notif}
                          onRead={handleMarkRead}
                        />
                        {i < notifications.length - 1 && (
                          <Separator className="mx-4" />
                        )}
                      </div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </ScrollArea>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
