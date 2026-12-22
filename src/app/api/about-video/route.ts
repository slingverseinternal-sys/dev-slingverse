
import { NextRequest, NextResponse } from "next/server";
import { isVideoAdminAuthenticated } from "@/lib/video-admin-auth";
import { promises as fs } from "node:fs";
import path from "node:path";

const DEFAULT_VIDEO_URL =
  "https://www.youtube-nocookie.com/embed/342EUtA0p_I";

const DATA_DIRECTORY = path.join(process.cwd(), "data");
const VIDEO_FILE = path.join(DATA_DIRECTORY, "about-video.json");

function getEmbedUrl(input: string): string | null {
  try {
    const url = new URL(input.trim());

    let videoId = "";

    if (
      url.hostname === "www.youtube.com" ||
      url.hostname === "youtube.com" ||
      url.hostname === "m.youtube.com"
    ) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v") || "";
      } else if (
        url.pathname.startsWith("/embed/") ||
        url.pathname.startsWith("/shorts/")
      ) {
        videoId = url.pathname.split("/")[2] || "";
      }
    } else if (url.hostname === "youtu.be") {
      videoId = url.pathname.split("/")[1] || "";
    } else if (
      url.hostname === "www.youtube-nocookie.com" ||
      url.hostname === "youtube-nocookie.com"
    ) {
      if (url.pathname.startsWith("/embed/")) {
        videoId = url.pathname.split("/")[2] || "";
      }
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return null;
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  } catch {
    return null;
  }
}

async function readVideoUrl(): Promise<string> {
  try {
    const content = await fs.readFile(VIDEO_FILE, "utf8");
    const parsed = JSON.parse(content);

    return (
      getEmbedUrl(parsed.videoUrl) ||
      DEFAULT_VIDEO_URL
    );
  } catch {
    return DEFAULT_VIDEO_URL;
  }
}

export async function GET() {
  const videoUrl = await readVideoUrl();

  return NextResponse.json({ videoUrl });
}

export async function PUT(request: NextRequest) {
  if (!isVideoAdminAuthenticated(request)) {
    return NextResponse.json(
      { error: "Unauthorized. Please login again." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    if (typeof body.videoUrl !== "string") {
      return NextResponse.json(
        { error: "Please provide a valid YouTube URL." },
        { status: 400 }
      );
    }

    const videoUrl = getEmbedUrl(body.videoUrl);

    if (!videoUrl) {
      return NextResponse.json(
        { error: "Invalid YouTube URL. Please enter a valid video link." },
        { status: 400 }
      );
    }

    await fs.mkdir(DATA_DIRECTORY, { recursive: true });

    await fs.writeFile(
      VIDEO_FILE,
      JSON.stringify({ videoUrl }, null, 2),
      "utf8"
    );

    return NextResponse.json({
      success: true,
      videoUrl,
      message: "Video updated successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to save video URL." },
      { status: 500 }
    );
  }
}
