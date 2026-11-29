import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const videos = await prisma.video.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      { videos, message: "Videos fetched successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to fetch videos:", error);
    return NextResponse.json(
      { message: "Could not fetch videos" },
      { status: 500 }
    );
  }
}
