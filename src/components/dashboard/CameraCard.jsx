import { Cctv, Maximize, MapPin, Wifi } from "lucide-react";

import { openFullscreen } from "../../utils/fullscreen";

const MEDIAMTX_URL = import.meta.env.VITE_MEDIAMTX_URL?.replace(/\/$/, "");

// Mendapatkan ID MongoDB
const getCameraId = (camera) => {
  return camera?._id || camera?.cameraid || camera?.id;
};

// Mendapatkan path MediaMTX
const getStreamPath = (camera) => {
  return (
    camera?.streamPath || camera?.mediamtxPath || camera?.cameraid || camera?.id
  );
};

export default function CameraCard({ camera }) {
  const cameraId = camera?._id || camera?.cameraid;
  const streamPath = `cam${cameraId}`;
  const elementId = `camera-${cameraId}`;

  return (
    <div className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-lg transition hover:border-blue-500/50">
      <div id={elementId} className="relative aspect-video bg-black">
        {streamPath ? (
          <iframe
            src={`${MEDIAMTX_URL}/${streamPath}?autoplay=true&muted=true`}
            title={camera.name}
            className="h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            <Cctv size={20} className="mr-2" />
            Path streaming belum tersedia
          </div>
        )}

        {/* LIVE BADGE */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-2 rounded-md bg-red-600 px-3 py-1.5 text-xs font-extrabold text-white shadow-lg">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white shadow-[0_0_8px_white]" />
          <span>LIVE</span>
        </div>

        <button
          onClick={() => openFullscreen(cameraId)}
          className="absolute bottom-3 right-3 z-20 rounded-lg bg-black/70 p-2 text-white opacity-0 transition hover:bg-blue-600 group-hover:opacity-100"
          title="Fullscreen"
        >
          <Maximize size={17} />
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 p-3">
        <div className="min-w-0">
          <h4 className="truncate text-sm font-semibold text-white">
            {camera.name || `Kamera ${cameraId}`}
          </h4>

          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {camera.ip || "-"}
            </span>

            <span className="text-slate-600">•</span>

            <span>{camera.groupname || "-"}</span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 rounded-full bg-green-500/10 px-2 py-1 text-xs text-green-400">
          <Wifi size={13} />
          Live
        </div>
      </div>
    </div>
  );
}
