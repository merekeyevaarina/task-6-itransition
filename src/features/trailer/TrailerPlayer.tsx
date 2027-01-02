"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button, Ratio } from "react-bootstrap";
import type { Trailer } from "@/types/trailer";
import { drawFrame, FRAME_HEIGHT, FRAME_WIDTH } from "./drawFrame";

type TrailerPlayerProps = {
  trailer: Trailer;
  active: boolean;
};

export function TrailerPlayer({ trailer, active }: TrailerPlayerProps) {
  const t = useTranslations("ui");
  const canvas = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);

  if (playing && !active) {
    setPlaying(false);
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

    let start: number | undefined;
    let frame = requestAnimationFrame(function step(now) {
      start ??= now;
      const time = (now - start) / 1000;

      if (time >= trailer.duration) {
        setPlaying(false);
        return;
      }

      drawFrame(context, trailer, time);
      frame = requestAnimationFrame(step);
    });

    return () => cancelAnimationFrame(frame);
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
            onClick={() => setPlaying(true)}
          >
            ▶ {t("play")}
          </Button>
        )}
      </div>
    </Ratio>
  );
}
