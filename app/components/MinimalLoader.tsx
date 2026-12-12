"use client";

import { useEffect, useState } from "react";

export default function MinimalLoader({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFading(true);
      onComplete?.();
    }, 250);

    const doneTimer = setTimeout(() => {
      setDone(true);
    }, 800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 bg-[#fafafa] transition-opacity duration-500 ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    />
  );
}
