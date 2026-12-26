"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Square, Volume2, VolumeX } from "lucide-react";
import { Spinner } from "react-bootstrap";
import type { TrailerStageProps } from "@/types/components";
import type { Playback, PlayerStatus } from "@/types/trailer";
import { claimStage } from "../services/activeStage";
import { playTrailer } from "../services/playTrailer";
import styles from "./Trailer.module.css";

export function TrailerStage({ trailer, title, text, onClose }: TrailerStageProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const playback = useRef<Playback>(null);
  const [status, setStatus] = useState<PlayerStatus>("loading");
  const [muted, setMuted] = useState(false);
  const close = useEffectEvent(onClose);

  useEffect(() => {
    if (!canvas.current) return;
    const release = claimStage(() => close());
    const current = playTrailer(canvas.current, trailer, {
      onStart: () => setStatus("playing"),
      onEnd: () => close(),
      onError: () => setStatus("failed"),
    });
    playback.current = current;

    return () => {
      release();
      current.stop();
    };
  }, [trailer]);

  function toggleSound() {
    playback.current?.setMuted(!muted);
    setMuted(!muted);
  }

  const soundLabel = muted ? text.unmute : text.mute;

  return (
    <div className={styles.frame}>
      <canvas ref={canvas} className={styles.canvas} role="img" aria-label={title} />
      {status === "loading" && (
        <span className={styles.message}>
          <Spinner animation="border" variant="light" role="status">
            <span className="visually-hidden">{text.loading}</span>
          </Spinner>
        </span>
      )}
      {status === "failed" && <span className={styles.message}>{text.trailerError}</span>}
      <div className={styles.controls}>
        <button type="button" className={styles.control} aria-label={soundLabel} title={soundLabel} onClick={toggleSound}>
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <button type="button" className={styles.control} aria-label={text.stop} title={text.stop} onClick={onClose}>
          <Square size={14} />
        </button>
      </div>
    </div>
  );
}
