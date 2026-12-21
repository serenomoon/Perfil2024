"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { VolumeOffIcon, VolumeOnIcon } from "./Icons";

const TRACK_SRC = encodeURI("/sounds/Carrying You Azumi Inoue.mp3");
const AMBIENT_VOLUME = 0.1;
const MUTED_STORAGE_KEY = "perfil-ambient-music-muted";

export function AmbientMusicButton() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = AMBIENT_VOLUME;

    try {
      if (window.sessionStorage.getItem(MUTED_STORAGE_KEY) === "true") {
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    // Attempt autoplay once on mount; never hijack arbitrary page clicks to start music
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        // Autoplay blocked by browser: user can opt in explicitly via the music button
        setIsPlaying(false);
      });
  }, []);

  const handleToggle = async (event) => {
    event.stopPropagation();

    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      try {
        window.sessionStorage.setItem(MUTED_STORAGE_KEY, "true");
      } catch {
        // Ignore storage errors
      }
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      window.sessionStorage.setItem(MUTED_STORAGE_KEY, "false");
    } catch {
      // Ignore storage errors
    }
    audio.volume = AMBIENT_VOLUME;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("[AmbientMusicButton] Failed to play ambient audio", error);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={TRACK_SRC} loop preload="auto" />
      <button
        type="button"
        onClick={handleToggle}
        title={isPlaying ? t.nav.audioMute : t.nav.audioPlay}
        aria-label={isPlaying ? t.nav.audioMute : t.nav.audioPlay}
        aria-pressed={isPlaying}
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
          isPlaying
            ? "bg-forest-dark/50 border-mostaza/50 text-mostaza hover:bg-forest/75"
            : "bg-forest-dark/40 border-white/25 text-white/75 hover:text-white hover:bg-forest-dark/60"
        }`}
      >
        {isPlaying ? <VolumeOnIcon size={18} /> : <VolumeOffIcon size={18} />}
      </button>
    </>
  );
}
