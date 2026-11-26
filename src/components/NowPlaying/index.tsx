import { useEffect, useState } from "react";
import { fetchLastFmTrack, LastFmTrack } from "../../utils/lastfm";

export const NowPlaying = () => {
  const [track, setTrack] = useState<LastFmTrack | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrack = async () => {
      const lastFmTrack = await fetchLastFmTrack();
      setTrack(lastFmTrack);
      setLoading(false);
    };

    loadTrack();

    // Refresh every 30 seconds
    const interval = setInterval(loadTrack, 30000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="inline-flex items-center gap-sm p-sm pr-md bg-surface border-2 border-ink rounded-lg shadow-card-sm animate-pulse">
        <div className="w-[40px] h-[40px] bg-surface-hover rounded-sm" />
        <div>
          <div className="h-[8px] w-[64px] bg-surface-hover rounded-sm mb-xs" />
          <div className="h-[12px] w-[128px] bg-surface-hover rounded-sm" />
        </div>
      </div>
    );
  }

  if (!track) {
    return null;
  }

  const isNowPlaying = track["@attr"]?.nowplaying === "true";
  const imageUrl =
    track.image.find((img) => img.size === "medium")?.["#text"] || "";

  return (
    <a
      href={track.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-sm max-w-full p-sm pr-md bg-surface border-2 border-ink rounded-lg shadow-card-sm no-underline transition-all duration-normal hover:bg-surface-hover hover:-translate-y-0.5 hover:shadow-card"
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt=""
          className="w-[40px] h-[40px] rounded-sm object-cover flex-shrink-0"
        />
      )}

      <div className="min-w-0">
        <div className="flex items-center gap-xs">
          <span className="text-[0.625rem] font-bold uppercase tracking-wider text-tertiary">
            {isNowPlaying ? "Now playing" : "Last played"}
          </span>
          {isNowPlaying && (
            <span className="flex gap-0.5" aria-hidden="true">
              <span
                className="w-[4px] h-[4px] bg-primary rounded-full animate-pulse"
                style={{ animationDelay: "0s" }}
              />
              <span
                className="w-[4px] h-[4px] bg-primary rounded-full animate-pulse"
                style={{ animationDelay: "0.2s" }}
              />
              <span
                className="w-[4px] h-[4px] bg-primary rounded-full animate-pulse"
                style={{ animationDelay: "0.4s" }}
              />
            </span>
          )}
        </div>

        <p className="m-0 text-sm text-primary leading-normal truncate">
          <span className="font-bold">{track.name}</span>
          <span className="text-secondary"> — {track.artist.name}</span>
        </p>
      </div>
    </a>
  );
};
