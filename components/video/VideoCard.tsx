"use client";

import type { Video } from "@/app/generated/prisma/client";
import dayjs from "dayjs";
import { filesize } from "filesize";
import { getCldImageUrl, getCldVideoUrl } from "next-cloudinary";
import React, { useCallback, useState } from "react";

interface VideoCardProps {
  video: Video;
  onDownload: (url: string, title: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onDownload }) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [previewError, setPreviewError] = useState<boolean>(false);

  const getThumbnailUrl = useCallback((publicId: string) => {
    return getCldImageUrl({
      src: publicId,
      width: 400,
      height: 225,
      crop: "fill",
      gravity: "auto",
      format: "jpg",
      quality: "auto",
      assetType: "video",
    });
  }, []);

  const getFullVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 1920,
      height: 1080,
      assetType: "video",
    });
  }, []);

  const getPreviewUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 400,
      height: 225,
      rawTransformations: ["e_preview:duration_15:max_seg_9:min_seg_1"],
      crop: "fill",
      gravity: "auto",
      format: "mp4",
      quality: "auto",
      assetType: "video",
    });
  }, []);

  const formatSize = useCallback((bytes: number) => {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
    return filesize(bytes, {
      base: 2,
      standard: "iec",
    });
  }, []);

  const formatDate = useCallback((date: Date | string) => {
    return dayjs(date).format("MMM DD, YYYY HH:mm");
  }, []);

  const formatDuration = useCallback((seconds: number) => {
    if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    }
    return `${m}:${s.toString().padStart(2, "0")}`;
  }, []);

  const originalBytes = Number(video.originalSize) || 0;
  const compressedBytes = Number(video.compressedSize) || 0;
  const compressionPercentage =
    originalBytes > 0
      ? Math.max(0, Math.round((1 - compressedBytes / originalBytes) * 100))
      : 0;

  const handlePreviewError = () => {
    setPreviewError(true);
  };

  return (
    <div
      className="card bg-base-100 border border-base-300 shadow-xl transition-all duration-300 hover:shadow-2xl overflow-hidden"
      onMouseEnter={() => {
        setPreviewError(false);
        setIsHovered(true);
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      <figure className="relative aspect-video bg-base-300 overflow-hidden">
        {isHovered ? (
          previewError ? (
            <div className="flex h-full w-full items-center justify-center bg-base-300 px-4 text-center">
              <p className="text-sm font-medium text-error">
                Preview not available
              </p>
            </div>
          ) : (
            <video
              src={getPreviewUrl(video.publicId)}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
              onError={handlePreviewError}
            />
          )
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={getThumbnailUrl(video.publicId)}
            alt={video.title}
            className="h-full w-full object-cover"
          />
        )}

        <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-lg bg-base-100/80 px-2 py-1 text-xs font-medium backdrop-blur-xs">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>{formatDuration(video.duration)}</span>
        </div>
      </figure>

      <div className="card-body gap-3 p-4">
        <div>
          <h2 className="card-title line-clamp-1 text-lg font-bold">
            {video.title}
          </h2>
          {video.description && (
            <p className="mt-1 line-clamp-2 text-sm text-base-content/70">
              {video.description}
            </p>
          )}
          <p className="mt-1 text-xs text-base-content/60">
            Uploaded {formatDate(video.createdAt)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-box bg-base-200/70 p-3 text-sm">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            >
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              <path d="M12 12v6" />
              <path d="m15 15-3-3-3 3" />
            </svg>
            <div>
              <div className="text-xs text-base-content/60">Original</div>
              <div className="font-semibold">{formatSize(originalBytes)}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0 text-secondary"
              aria-hidden="true"
            >
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              <path d="M12 18v-6" />
              <path d="m9 15 3 3 3-3" />
            </svg>
            <div>
              <div className="text-xs text-base-content/60">Compressed</div>
              <div className="font-semibold">{formatSize(compressedBytes)}</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-base-300 pt-3">
          <div className="text-sm font-semibold">
            Compression:{" "}
            <span className="text-accent">{compressionPercentage}%</span>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-sm gap-1.5"
            onClick={() =>
              onDownload(getFullVideoUrl(video.publicId), video.title)
            }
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
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
