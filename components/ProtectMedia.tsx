"use client";

import { useEffect } from "react";

// The gallery frames count too: their play icon sits on top of the picture.
const MEDIA = "img, video, [data-slide]";

/**
 * Blocks the menu (right click, or long press on Android) and dragging on photos and
 * videos. It only discourages copying: the browser still has to download the file.
 */
export default function ProtectMedia() {
  useEffect(() => {
    const block = (e: Event) => {
      if (e.target instanceof Element && e.target.closest(MEDIA)) e.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);

  return null;
}
