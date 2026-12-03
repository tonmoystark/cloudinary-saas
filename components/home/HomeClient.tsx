"use client";

import type { Video } from "@/app/generated/prisma/client";
import VideoCard from "@/components/video/VideoCard";
import { useUser } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ArrowRight, Film, Lock, RefreshCw, Share2, Upload } from "lucide-react";
import Link from "next/link";
import React, { useCallback, useState } from "react";

interface VideosResponse {
  videos: Video[];
  message: string;
}

export default function HomeClient() {
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const { isSignedIn, isLoaded } = useUser();

  const {
    data: videos = [],
    isPending,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery<Video[], Error>({
    queryKey: ["videos"],
    queryFn: async () => {
      try {
        const { data } = await axios.get<VideosResponse>("/api/video");
        return Array.isArray(data.videos) ? data.videos : [];
      } catch (err) {
        if (axios.isAxiosError<{ message?: string; error?: string }>(err)) {
          throw new Error(
            err.response?.data?.message ||
              err.response?.data?.error ||
              err.message ||
              "Failed to fetch videos"
          );
        }
        throw err instanceof Error ? err : new Error("Failed to fetch videos");
      }
    },
  });

  const handleDownload = useCallback(async (url: string, title: string) => {
    setDownloadError(null);
    const filename = `${title.trim().replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "video"}.mp4`;

    try {
      const response = await axios.get<Blob>(url, { responseType: "blob" });
      const blobUrl = window.URL.createObjectURL(response.data);
      try {
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } finally {
        window.URL.revokeObjectURL(blobUrl);
      }
    } catch {
      setDownloadError("Could not download the video. Please try again.");
    }
  }, []);

  return (
    <div className="container mx-auto max-w-6xl space-y-6">
      {/* Mobile-only Social Share Feature Section */}
      <section
        aria-label="Social Share"
        className="card border border-base-300 bg-base-200 shadow-sm lg:hidden"
      >
        <div className="card-body gap-3 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Share2 className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-base font-bold tracking-tight">
                Social Share Image Creator
              </h2>
              <p className="mt-0.5 text-xs text-base-content/70">
                Resize and smart-crop images for Instagram, X, YouTube,
                LinkedIn, or custom aspect ratios with Cloudinary.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <span className="badge badge-outline badge-xs">1:1 Square</span>
            <span className="badge badge-outline badge-xs">4:5 Portrait</span>
            <span className="badge badge-outline badge-xs">9:16 Story</span>
            <span className="badge badge-outline badge-xs">16:9 Banner</span>
            <span className="badge badge-outline badge-xs">Custom Size</span>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            {!isLoaded ? (
              <div className="skeleton h-8 w-full" />
            ) : isSignedIn ? (
              <Link
                href="/social-share"
                className="btn btn-primary btn-sm w-full gap-2"
              >
                Open Social Share
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <div className="flex w-full flex-col gap-2">
                <p className="flex items-center gap-1.5 text-xs text-base-content/70">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  Sign in required to upload and transform images.
                </p>
                <Link
                  href="/sign-in?redirect_url=/social-share"
                  className="btn btn-primary btn-sm w-full gap-2"
                >
                  <Lock className="h-4 w-4" />
                  Sign In to Use Social Share
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">Videos</h1>
            {!isPending && !isError && (
              <span className="badge badge-neutral">{videos.length}</span>
            )}
          </div>
          <p className="mt-1 text-sm text-base-content/70">
            Hover over any video to preview it, or download the optimized MP4.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="btn btn-ghost btn-sm gap-2"
          >
            <RefreshCw
              className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
          <Link href="/video-upload" className="btn btn-primary btn-sm gap-2">
            <Upload className="h-4 w-4" />
            Upload Video
          </Link>
        </div>
      </div>

      {downloadError && (
        <div role="alert" className="alert alert-error">
          <span>{downloadError}</span>
        </div>
      )}

      {isPending ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="card border border-base-300 bg-base-200 overflow-hidden"
            >
              <div className="skeleton aspect-video w-full rounded-none" />
              <div className="card-body gap-3 p-4">
                <div className="skeleton h-5 w-3/4" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-14 w-full" />
                <div className="flex items-center justify-between pt-2">
                  <div className="skeleton h-4 w-24" />
                  <div className="skeleton h-8 w-24" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div role="alert" className="alert alert-error justify-between">
          <span>{error.message}</span>
          <button
            type="button"
            onClick={() => refetch()}
            className="btn btn-sm"
          >
            Try Again
          </button>
        </div>
      ) : videos.length === 0 ? (
        <div className="card border border-base-300 bg-base-200 py-16 text-center">
          <div className="card-body items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-base-300 text-base-content/70">
              <Film className="h-7 w-7" />
            </div>
            <h2 className="text-xl font-semibold">No videos uploaded yet</h2>
            <p className="max-w-sm text-sm text-base-content/70">
              Upload your first video to compress it with Cloudinary and see it
              here.
            </p>
            <Link href="/video-upload" className="btn btn-primary mt-2 gap-2">
              <Upload className="h-4 w-4" />
              Upload Video
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onDownload={handleDownload}
            />
          ))}
        </div>
      )}
    </div>
  );
}
