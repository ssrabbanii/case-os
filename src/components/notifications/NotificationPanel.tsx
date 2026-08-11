"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";
import { useAppStore } from "@/lib/app-store";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function NotificationPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const notifications = useAppStore((s) => s.notifications);
  const markRead = useAppStore((s) => s.markNotificationRead);
  const markAll = useAppStore((s) => s.markAllNotificationsRead);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="fixed inset-0 z-[60] bg-black/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col bg-white shadow-[var(--shadow-lift)] sm:inset-y-3 sm:right-3 sm:rounded-[24px]"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <p className="font-bold">Notifications</p>
                <p className="text-xs text-muted">Requires action and updates</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={markAll}
                  className="text-xs font-semibold text-accent"
                >
                  Mark all read
                </button>
                <button onClick={onClose} className="rounded-full p-2 hover:bg-black/[0.04]">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-3">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={cn(
                    "mb-2 rounded-2xl border border-border p-3.5",
                    !n.read && "bg-accent-soft/30"
                  )}
                >
                  <p className="text-sm font-semibold">{n.title}</p>
                  <p className="mt-1 text-sm text-muted">{n.body}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-muted-soft">{n.time}</span>
                    <div className="flex gap-2">
                      {!n.read && (
                        <button
                          onClick={() => markRead(n.id)}
                          className="text-xs font-semibold text-muted"
                        >
                          Mark read
                        </button>
                      )}
                      {n.href && (
                        <Link
                          href={n.href}
                          onClick={onClose}
                          className="text-xs font-semibold text-accent"
                        >
                          Open
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border p-4">
              <Button variant="secondary" fullWidth onClick={onClose}>
                Close
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
