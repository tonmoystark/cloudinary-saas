"use client";
import { Video } from "@/app/generated/prisma/client";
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
    if (bytes === 0) return "0 B";
    return filesize(bytes, {
      base: 2,
      standard: "iec",
    });
  }, []);

  const formatDate = useCallback((dateString: string) => {
    return dayjs(dateString).format("MMM DD, YYYY HH:mm");
  }, []);

  const formatDuration = useCallback((seconds: number) => {
    if (seconds === 0) return "0:00";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    }
    return `${m}:${s.toString().padStart(2, "0")}`;
  }, []);

  

  return <div>VideoCard</div>;
};

export default VideoCard;
