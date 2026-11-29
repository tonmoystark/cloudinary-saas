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

  const getFullVideoUrl = () => {};

  

  return <div>VideoCard</div>;
};

export default VideoCard;
