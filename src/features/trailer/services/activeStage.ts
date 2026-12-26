let closeActive: (() => void) | null = null;

export function claimStage(close: () => void): () => void {
  closeActive?.();
  closeActive = close;

  return () => {
    if (closeActive === close) closeActive = null;
  };
}
