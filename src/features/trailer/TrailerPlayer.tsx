"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button, Ratio, Spinner } from "react-bootstrap";
import type { Trailer } from "@/types/trailer";
import { drawFrame, FRAME_HEIGHT, FRAME_WIDTH } from "./drawFrame";
import { loadClip, releaseClip } from "./loadClip";
import { getScene, getTransition } from "./timeline";

type TrailerPlayerProps = {
  trailer: Trailer;
  active: boolean;
};

export function TrailerPlayer({ trailer, active }: TrailerPlayerProps) {
  const t = useTranslations("ui");
  const canvas = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "playing">("idle");
  const playing = status !== "idle";

  if (playing && !active) {
    setStatus("idle");
  }

  useEffect(() => {
    const context = canvas.current?.getContext("2d");

    if (!context) {
      return;
    }

    if (!playing) {
      drawFrame(context, trailer, trailer.duration);
      return;
    }

    const clips = trailer.shots.map(loadClip);
    const videos = clips.map(({ video }) => video);
    let cancelled = false;
    let frame = 0;
    let start: number | undefined;

    function step(context: CanvasRenderingContext2D, now: number) {
      start ??= now;
      const time = (now - start) / 1000;

      if (time >= trailer.duration) {
        setStatus("idle");
        return;
      }

      const { content } = getScene(trailer, time);
      const outgoing = getTransition(trailer, time)?.previous.content;

      videos.forEach((video, shot) => {
        const current = trailer.shots[shot];

        if (current !== content && current !== outgoing) {
          video.pause();
        } else if (video.paused) {
          video.play().catch(() => {});
        }
      });

      drawFrame(context, trailer, time, videos);
      frame = requestAnimationFrame((next) => step(context, next));
    }

    Promise.all(clips.map(({ ready }) => ready)).then(() => {
      if (!cancelled) {
        setStatus("playing");
        frame = requestAnimationFrame((now) => step(context, now));
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      videos.forEach(releaseClip);
    };
  }, [playing, trailer]);

  return (
    <Ratio aspectRatio="16x9">
      <div>
        <canvas
          ref={canvas}
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          role="img"
          aria-label={trailer.title.text}
          className="w-100 h-100 rounded"
        />
        {!playing && (
          <Button
            variant="light"
            size="sm"
            className="position-absolute bottom-0 start-50 translate-middle-x mb-2 text-nowrap"
            onClick={() => setStatus("loading")}
          >
            ▶ {t("play")}
          </Button>
        )}
        {status === "loading" && (
          <Spinner
            variant="light"
            className="position-absolute top-50 start-50"
          />
        )}
      </div>
    </Ratio>
  );
}
