import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Clock, Music2, Plus, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiApplemusic, SiSpotify } from "react-icons/si";
import { useSearchSongs } from "../hooks/useQueries";
import type { SongResult } from "../types";

// Famous artists known primarily on Spotify vs Apple Music
const APPLE_MUSIC_ARTISTS = new Set([
  "Taylor Swift",
  "Frank Ocean",
  "Drake",
  "Beyoncé",
]);

function getFamousArtistIcon(famousArtist: string) {
  if (APPLE_MUSIC_ARTISTS.has(famousArtist)) {
    return <SiApplemusic className="h-3.5 w-3.5 text-pink-500" />;
  }
  return <SiSpotify className="h-3.5 w-3.5 text-emerald-500" />;
}

interface SongSearchPickerProps {
  onAdd: (song: SongResult) => void;
  /** Songs already in queue — used for duplicate detection */
  existingSongs: { title: string; artist: string }[];
  className?: string;
  placeholder?: string;
}

export function SongSearchPicker({
  onAdd,
  existingSongs,
  className,
  placeholder = "Search songs worldwide...",
}: SongSearchPickerProps) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounce 300ms
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(t);
  }, [query]);

  const { data: results = [], isFetching } = useSearchSongs(debouncedQuery);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function isDuplicate(song: SongResult) {
    return existingSongs.some(
      (s) =>
        s.title.toLowerCase() === song.title.toLowerCase() &&
        s.artist.toLowerCase() === song.artist.toLowerCase(),
    );
  }

  function handleAdd(song: SongResult) {
    onAdd(song);
    setQuery("");
    setDebouncedQuery("");
    setOpen(false);
    inputRef.current?.focus();
  }

  const showDropdown = open && debouncedQuery.trim().length > 0;

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className="pl-9 pr-4 bg-muted/60 border-transparent focus:border-primary focus:bg-background transition-smooth"
          data-ocid="song-search-input"
          autoComplete="off"
        />
        {isFetching && (
          <div className="absolute right-3 h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        )}
      </div>

      {/* Dropdown results */}
      {showDropdown && (
        <div
          className="absolute z-50 mt-1 w-full overflow-hidden rounded-xl border border-border bg-card shadow-lg"
          data-ocid="song-search-results"
        >
          {results.length === 0 && !isFetching ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center text-muted-foreground">
              <Music2 className="h-7 w-7 opacity-30" />
              <p className="text-sm">No songs found for "{debouncedQuery}"</p>
            </div>
          ) : (
            <ul className="max-h-72 overflow-y-auto py-1">
              {results.map((song, i) => {
                const dupe = isDuplicate(song);
                return (
                  <li key={`${song.title}-${song.artist}-${i}`}>
                    <div
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 transition-colors",
                        dupe
                          ? "opacity-50 cursor-not-allowed"
                          : "hover:bg-muted/60 cursor-pointer",
                      )}
                    >
                      {/* Icon placeholder */}
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted">
                        <Music2 className="h-4 w-4 text-muted-foreground" />
                      </div>

                      {/* Info */}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground leading-tight">
                          {song.title}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <p className="truncate text-xs text-muted-foreground">
                            {song.artist}
                          </p>
                          {song.famousArtist && (
                            <Badge
                              variant="secondary"
                              className="flex items-center gap-1 px-1.5 py-0 text-[10px] font-medium leading-4 shrink-0"
                            >
                              {getFamousArtistIcon(song.famousArtist)}
                              {song.famousArtist}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Duration */}
                      <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground font-mono">
                        <Clock className="h-3 w-3" />
                        {song.duration}
                      </span>

                      {/* Add button */}
                      <Button
                        type="button"
                        size="icon"
                        variant={dupe ? "ghost" : "outline"}
                        className={cn(
                          "h-7 w-7 shrink-0 transition-smooth",
                          !dupe && "hover:border-primary hover:text-primary",
                        )}
                        disabled={dupe}
                        onClick={() => !dupe && handleAdd(song)}
                        data-ocid={`song-add-${i}`}
                        aria-label={
                          dupe ? "Already added" : `Add ${song.title}`
                        }
                        title={
                          dupe ? "Already in playlist" : `Add ${song.title}`
                        }
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
