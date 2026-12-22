
"use client";

import { useState } from "react";
import {
  LockKeyhole,
  Pencil,
  Save,
  X,
  Loader2,
  LogOut,
  ShieldCheck,
} from "lucide-react";

export default function FooterVideoAdmin() {
  const [showLogin, setShowLogin] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<
    "success" | "error"
  >("error");

  const handleLogin = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/video-auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Invalid email or password.");
        setMessageType("error");
        return;
      }

      const videoResponse = await fetch("/api/about-video");

      if (!videoResponse.ok) {
        throw new Error("Unable to load current video.");
      }

      const videoData = await videoResponse.json();

      setNewVideoUrl(videoData.videoUrl || "");
      setShowLogin(false);
      setShowEditor(true);
      setPassword("");
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to authenticate. Please try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/about-video", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          videoUrl: newVideoUrl,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Unable to update video.");
        setMessageType("error");
        return;
      }

      setNewVideoUrl(data.videoUrl);
      setMessage("Video updated successfully!");
      setMessageType("success");
    } catch {
      setMessage("Something went wrong. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/video-auth", {
        method: "DELETE",
      });
    } finally {
      setShowEditor(false);
      setShowLogin(false);
      setEmail("");
      setPassword("");
      setNewVideoUrl("");
      setMessage("");
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          setMessage("");
          setShowLogin(!showLogin);
          setShowEditor(false);
        }}
        className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-accent hover:bg-accent hover:text-slate-950"
      >
        <ShieldCheck size={16} />
        Admin
      </button>

      {showLogin && (
        <div className="absolute bottom-full right-0 z-50 mb-4 w-[min(90vw,360px)] rounded-2xl border border-white/10 bg-slate-950 p-6 shadow-2xl">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">
              Admin Authentication
            </h3>

            <button
              type="button"
              onClick={() => setShowLogin(false)}
              aria-label="Close login"
              className="text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mb-5 flex items-center gap-3 text-slate-300">
            <LockKeyhole className="text-accent" size={20} />
            <p className="text-sm">
              Login to manage the About SlingVerse video.
            </p>
          </div>

          <label className="mb-2 block text-sm text-slate-300">
            Admin Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter admin email"
            autoComplete="username"
            className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-accent"
          />

          <label className="mb-2 block text-sm text-slate-300">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoComplete="current-password"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleLogin();
            }}
            className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-accent"
          />

          {message && (
            <p className="mb-4 text-sm text-red-400">
              {message}
            </p>
          )}

          <button
            type="button"
            onClick={handleLogin}
            disabled={loading || !email.trim() || !password}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-slate-950 transition hover:opacity-90 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <LockKeyhole size={18} />
            )}
            Login
          </button>
        </div>
      )}

      {showEditor && (
        <div className="absolute bottom-full right-0 z-50 mb-4 w-[min(90vw,420px)] rounded-2xl border border-accent/20 bg-slate-950 p-6 shadow-2xl">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-white">
              Edit YouTube Video
            </h3>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

          <label className="mb-2 block text-sm text-slate-300">
            New YouTube Video Link
          </label>

          <input
            type="url"
            value={newVideoUrl}
            onChange={(e) => setNewVideoUrl(e.target.value)}
            placeholder="Paste YouTube video URL"
            className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-accent"
          />

          <p className="mb-5 text-xs text-slate-400">
            Paste a standard YouTube video link, youtu.be link,
            or YouTube embed link.
          </p>

          <button
            type="button"
            onClick={handleSave}
            disabled={loading || !newVideoUrl.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-slate-950 hover:opacity-90 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Save size={18} />
            )}
            Save Video
          </button>

          <button
            type="button"
            onClick={() => {
              setShowEditor(false);
              setMessage("");
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-white hover:bg-white/10"
          >
            <X size={18} />
            Close
          </button>

          {message && (
            <p
              className={`mt-4 text-sm ${
                messageType === "success"
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {message}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
