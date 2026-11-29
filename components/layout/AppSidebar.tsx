"use client";

import { useClerk, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import Theme from "@/components/theme/Theme";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/home",
    label: "Home",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <rect width="7" height="9" x="3" y="3" rx="1" />
        <rect width="7" height="5" x="14" y="3" rx="1" />
        <rect width="7" height="9" x="14" y="12" rx="1" />
        <rect width="7" height="5" x="3" y="16" rx="1" />
      </svg>
    ),
  },
  {
    href: "/social-share",
    label: "Social Share",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
        <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
      </svg>
    ),
  },
  {
    href: "/video-upload",
    label: "Video Upload",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" x2="12" y1="3" y2="15" />
      </svg>
    ),
  },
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
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </label>
          </div>

          <div className="flex-1">
            <Link
              href="/home"
              className="btn btn-ghost text-lg font-bold tracking-tight lg:hidden"
            >
              Cloudinary SaaS
            </Link>
          </div>

          <div className="flex flex-none items-center gap-3">
            <label
              className="flex cursor-pointer items-center gap-2 text-xs text-base-content/70"
              title="Toggle theme"
            >
              <Theme />
            </label>

            {isLoaded && user ? (
              <div className="flex items-center gap-3">
                <span className="hidden max-w-44 truncate text-sm text-base-content/80 sm:inline">
                  {user.username || user.primaryEmailAddress?.emailAddress}
                </span>
                <UserButton />
              </div>
            ) : isLoaded ? (
              <Link href="/sign-in" className="btn btn-primary btn-sm">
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
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
              </svg>
            </div>
            <Link
              href="/home"
              onClick={() => setSidebarOpen(false)}
              className="text-lg font-bold tracking-tight"
            >
              Cloudinary SaaS
            </Link>
          </div>

          {/* Nav Links */}
          <nav aria-label="Main navigation" className="flex-1 p-4">
            <ul className="menu w-full gap-1.5 p-0">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={
                        isActive
                          ? "active bg-primary text-primary-content font-medium"
                          : "hover:bg-base-300"
                      }
                    >
                      {item.icon}
                      <span>{item.label}</span>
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
                className="btn btn-outline btn-error btn-sm w-full gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" x2="9" y1="12" y2="12" />
                </svg>
                Sign Out
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
