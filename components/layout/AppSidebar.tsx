"use client";

import { useClerk, UserButton, useUser } from "@clerk/nextjs";
import {
  Cloud,
  LayoutDashboard,
  LogOut,
  Menu,
  Share2,
  Upload,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import Theme from "@/components/theme/Theme";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: LayoutDashboard },
  { href: "/social-share", label: "Social Share", icon: Share2 },
  { href: "/video-upload", label: "Video Upload", icon: Upload },
];

export default function AppSidebar({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { signOut } = useClerk();
  const { user, isLoaded } = useUser();

  const handleSignOut = async () => {
    await signOut({ redirectUrl: "/sign-in" });
  };

  return (
    <div className="drawer lg:drawer-open min-h-screen bg-base-100">
      <input
        id="app-sidebar-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={sidebarOpen}
        onChange={(e) => setSidebarOpen(e.target.checked)}
      />

      {/* Main Content Area */}
      <div className="drawer-content flex min-h-screen flex-col">
        <header className="navbar sticky top-0 z-20 border-b border-base-300 bg-base-200/90 px-4 backdrop-blur-xs">
          <div className="flex-none lg:hidden">
            <label
              htmlFor="app-sidebar-drawer"
              aria-label="Open navigation menu"
              className="btn btn-square btn-ghost"
            >
              <Menu className="h-6 w-6" />
            </label>
          </div>

          <div className="flex-1">
            <Link
              href="/"
              className="btn btn-ghost text-lg font-bold tracking-tight lg:hidden"
            >
              Cloudinary SaaS
            </Link>
          </div>

          <div className="flex flex-none items-center gap-3">
            <Theme />

            {isLoaded && user ? (
              <div className="flex items-center gap-3">
                <span className="hidden max-w-44 truncate text-sm text-base-content/80 sm:inline">
                  {user.username || user.primaryEmailAddress?.emailAddress}
                </span>
                <UserButton />
              </div>
            ) : isLoaded ? (
              <Link
                href="https://willing-chipmunk-571.accounts.dev/sign-in?redirect_url=http%3A%2F%2Flocalhost%3A3000%2Fsocial-share"
                className="btn btn-primary btn-sm"
              >
                Sign In
              </Link>
            ) : null}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>

      {/* Sidebar */}
      <div className="drawer-side z-30">
        <label
          htmlFor="app-sidebar-drawer"
          aria-label="Close navigation menu"
          className="drawer-overlay"
        />

        <aside className="flex min-h-full w-64 flex-col border-r border-base-300 bg-base-200">
          {/* Brand */}
          <div className="flex h-16 items-center gap-3 border-b border-base-300 px-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-content">
              <Cloud className="h-5 w-5" />
            </div>
            <Link
              href="/"
              onClick={() => setSidebarOpen(false)}
              className="text-lg font-bold tracking-tight"
            >
              Cloudinary SaaS
            </Link>
          </div>

          {/* Nav Links */}
          <nav aria-label="Main navigation" className="flex-1 p-4">
            <ul className="menu w-full gap-1.5 p-0">
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                const isActive =
                  href === "/"
                    ? pathname === "/"
                    : pathname === href || pathname.startsWith(`${href}/`);

                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setSidebarOpen(false)}
                      className={
                        isActive
                          ? "active bg-primary text-primary-content font-medium"
                          : "hover:bg-base-300"
                      }
                    >
                      <Icon className="h-5 w-5" />
                      <span>{label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer Sign Out */}
          {isLoaded && user && (
            <div className="border-t border-base-300 p-4">
              <button
                type="button"
                onClick={handleSignOut}
                className="btn btn-sm w-full gap-2 border border-red-600/35 bg-red-600/10 text-red-700 hover:border-red-600 hover:bg-red-600 hover:text-white in-data-[theme=forest]:border-error/60 in-data-[theme=forest]:bg-error/10 in-data-[theme=forest]:text-error in-data-[theme=forest]:hover:border-error in-data-[theme=forest]:hover:bg-error in-data-[theme=forest]:hover:text-error-content"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
