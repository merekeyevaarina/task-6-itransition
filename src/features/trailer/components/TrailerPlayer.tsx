"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { TrailerPlayerProps } from "@/types/components";
import { unlockAudio } from "../services/audioContext";
import { FONTS } from "../services/fonts";
import { clipUrl } from "../services/loadVideos";
import { TrailerStage } from "./TrailerStage";
import styles from "./Trailer.module.css";

export function TrailerPlayer({ trailer, title, text }: TrailerPlayerProps) {
  const [open, setOpen] = useState(false);
  const { shot } = trailer.scenes[trailer.scenes.length - 1];

  function play() {
    unlockAudio();
    setOpen(true);
  }

  if (open) {
    return (
      <TrailerStage trailer={trailer} title={title} text={text} onClose={() => setOpen(false)} />
    );
  }

  return (
    <div className={styles.frame}>
      <Image className={styles.still} src={clipUrl(shot.clip, "jpg")} alt="" fill unoptimized />
      <span
        className={styles.grade}
        style={{ background: shot.grade.color, mixBlendMode: shot.grade.blend, opacity: shot.grade.strength }}
      />
      <span className={styles.shade} />
      <button type="button" className={styles.play} aria-label={`${text.play}: ${title}`} onClick={play}>
        <Play size={22} />
      </button>
      <span
        className={styles.title}
        style={{ color: trailer.style.color, fontFamily: FONTS[trailer.style.font] }}
      >
        {title}
      </span>
    </div>
  );
}
