import { useEffect, useState } from "react";
import { Cctv, Maximize, MapPin } from "lucide-react";
import { getStreamStatus } from "../../services/cameraService";
import { openFullscreen } from "../../utils/fullscreen";

const MEDIAMTX_URL = import.meta.env.VITE_MEDIAMTX_URL?.replace(/\/$/, "");

// Mendapatkan ID kamera
const getCameraId = (camera) => {
  return camera?._id || camera?.cameraid || camera?.id;
};

// Mendapatkan path MediaMTX
const getStreamPath = (camera) => {
  const path =
    camera?.streamPath ||
    camera?.mediamtxPath ||
    camera?.cameraid ||
    camera?.id;

  if (!path) return null;

  return String(path).startsWith("cam") ? String(path) : `cam${path}`;
};

export default function CameraCard({ camera }) {
  const cameraId = getCameraId(camera);
  const streamPath = getStreamPath(camera);
  const elementId = `camera-${cameraId}`;

  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);

  // Pemeriksaan status stream MediaMTX
  useEffect(() => {
    if (!streamPath) {
      setReady(false);
      setChecking(false);
      return;
    }

    let mounted = true;
    let interval;

    const checkStream = async () => {
      try {
        const data = await getStreamStatus(streamPath);

        if (mounted) {
          setReady(data.ready === true);
          setChecking(false);
        }
      } catch (error) {
        console.error("Gagal memeriksa stream:", error);

        if (mounted) {
          setReady(false);
          setChecking(false);
        }
      }
    };

    checkStream();

    interval = setInterval(checkStream, 5000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [streamPath]);

  return (
    <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg transition hover:border-blue-400">
      {/* AREA VIDEO */}
      <div
        id={elementId}
        className="relative aspect-video overflow-hidden bg-slate-950"
      >
        {ready ? (
          <iframe
            key={streamPath}
            src={`${MEDIAMTX_URL}/${streamPath}?autoplay=true&muted=true`}
            title={camera.name}
            className="h-full w-full border-0"
            allow="autoplay; fullscreen; picture-in-picture"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-800">
              <Cctv size={32} className="text-slate-500" />
            </div>

            <h3 className="text-sm font-bold tracking-wider text-white">
              {checking ? "MEMERIKSA KAMERA" : "KAMERA OFFLINE"}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              {checking
                ? "Memeriksa koneksi stream..."
                : "Stream tidak tersedia"}
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-blue-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
              Mencoba menghubungkan kembali...
            </div>
          </div>
        )}

        {/* STATUS BADGE */}
        <div
          className={`absolute right-3 top-3 z-20 flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-extrabold text-white shadow-lg ${
            ready ? "bg-red-600" : "bg-slate-700"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              ready ? "animate-pulse bg-white" : "bg-slate-400"
            }`}
          />

          <span>{ready ? "LIVE" : "OFFLINE"}</span>
        </div>

        {/* FULLSCREEN */}
        <button
          onClick={() => openFullscreen(cameraId)}
          className="absolute bottom-3 right-3 z-20 rounded-lg bg-black/70 p-2 text-white opacity-0 transition hover:bg-blue-600 group-hover:opacity-100"
          title="Fullscreen"
        >
          <Maximize size={17} />
        </button>
      </div>

      {/* INFORMASI KAMERA */}
      <div className="flex items-center justify-between gap-3 p-3">
        <div className="min-w-0">
          <h4 className="truncate text-sm font-semibold text-slate-800">
            {camera.name || `Kamera ${cameraId}`}
          </h4>

          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {camera.ip || "-"}
            </span>

            <span className="text-slate-400">•</span>

            <span>{camera.groupname || "-"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
