const VIEWMASTER_SOUNDS = Object.freeze([
  "/sounds/viewmaster1.mp3",
  "/sounds/viewmaster2.mp3",
  "/sounds/viewmaster3.mp3",
]);

const FILM_REEL_SOUNDS = Object.freeze([
  "/sounds/carrete1.mp3",
  "/sounds/carrete2.mp3",
  "/sounds/carrete3.mp3",
]);

function createRandomSoundPlayer(sources, volume) {
  let lastIndex = -1;
  let pool = null;

  return () => {
    if (typeof window === "undefined") return;

    if (!pool) {
      pool = sources.map((src) => {
        const audio = new Audio(src);
        audio.preload = "auto";
        audio.volume = volume;
        return audio;
      });
    }

    if (pool.length === 0) return;

    let nextIndex = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && nextIndex === lastIndex) {
      nextIndex = (nextIndex + 1) % pool.length;
    }
    lastIndex = nextIndex;

    const audio = pool[nextIndex];
    audio.currentTime = 0;
    audio.volume = volume;
    audio.play().catch(() => {
      // Ignore browser autoplay restrictions before first user gesture
    });
  };
}

export const playRandomViewMasterClick = createRandomSoundPlayer(
  VIEWMASTER_SOUNDS,
  0.35
);

export const playRandomFilmReelSound = createRandomSoundPlayer(
  FILM_REEL_SOUNDS,
  0.35
);

const FILM_REEL_SPIN_SRC = "/sounds/carrete_full.mp3";
const FILM_REEL_SPIN_VOLUME = 0.45;
let spinAudio = null;

export function startFilmReelSpinSound() {
  if (typeof window === "undefined") return;

  if (!spinAudio) {
    spinAudio = new Audio(FILM_REEL_SPIN_SRC);
    spinAudio.loop = true;
    spinAudio.preload = "auto";
    spinAudio.volume = FILM_REEL_SPIN_VOLUME;
  }

  spinAudio.currentTime = 0;
  spinAudio.volume = FILM_REEL_SPIN_VOLUME;
  spinAudio.play().catch(() => {
    // Ignore browser autoplay restrictions before first user gesture
  });
}

export function stopFilmReelSpinSound() {
  if (!spinAudio) return;
  spinAudio.pause();
  spinAudio.currentTime = 0;
}
