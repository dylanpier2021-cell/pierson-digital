"use client";
// These pages choose their layout from the window's width while they render.
// The server has no window, so the first draw (server HTML and the browser's
// matching first pass) uses a phone width. Right after, it switches to the
// real width. That way the words are in the page's HTML, where Google and AI
// search can read them without running any JavaScript.
import { createContext, useContext, useState, useEffect, useLayoutEffect } from "react";

const FIRST_WIDTH = 390;
const WidthContext = createContext(FIRST_WIDTH);
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

export const useViewWidth = () => useContext(WidthContext);

export default function ClientOnly({ children }) {
  const [width, setWidth] = useState(FIRST_WIDTH);
  useBeforePaint(() => {
    const update = () => setWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return <WidthContext.Provider value={width}>{children}</WidthContext.Provider>;
}
