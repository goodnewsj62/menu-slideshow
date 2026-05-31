"use client";

import dynamic from "next/dynamic";
import {
  forwardRef,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const HTMLFlipBook = dynamic(() => import("react-pageflip"), {
  ssr: false,
});

const PAGE_WIDTH = 600;
const MIN_PAGE_WIDTH = 320;
const MAX_PAGE_WIDTH = 1200;
const MIN_PAGE_HEIGHT = 380;
const WRAPPER_PADDING_Y = 64;

export type FlipBookDimensions = {
  width: number;
  height: number;
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
};

function computeFlipBookDimensions(viewportHeight: number): FlipBookDimensions {
  const availableHeight = Math.max(viewportHeight - WRAPPER_PADDING_Y, 0);
  const pageHeight = Math.max(MIN_PAGE_HEIGHT, Math.floor(availableHeight));

  return {
    width: PAGE_WIDTH,
    height: pageHeight,
    minWidth: MIN_PAGE_WIDTH,
    maxWidth: MAX_PAGE_WIDTH,
    minHeight: MIN_PAGE_HEIGHT,
    maxHeight: pageHeight,
  };
}

const DEFAULT_DIMENSIONS: FlipBookDimensions = {
  width: PAGE_WIDTH,
  height: 800,
  minWidth: MIN_PAGE_WIDTH,
  maxWidth: MAX_PAGE_WIDTH,
  minHeight: MIN_PAGE_HEIGHT,
  maxHeight: 800,
};

export function useFlipBookDimensions(): FlipBookDimensions {
  const [dimensions, setDimensions] = useState<FlipBookDimensions>(() => {
    if (typeof window === "undefined") {
      return DEFAULT_DIMENSIONS;
    }

    return computeFlipBookDimensions(window.innerHeight);
  });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions(computeFlipBookDimensions(window.innerHeight));
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  return dimensions;
}

export const FlipPage = forwardRef<
  HTMLDivElement,
  { children: ReactNode; className?: string }
>(function FlipPage({ children, className }, ref) {
  return (
    <div
      ref={ref}
      className={
        className ??
        "h-full w-full overflow-hidden [&>section]:h-full [&>section]:min-h-0"
      }
    >
      {children}
    </div>
  );
});

type MenuFlipBookProps = {
  children: ReactNode;
};

export function MenuFlipBook({ children }: MenuFlipBookProps) {
  const { width, height, minWidth, maxWidth, minHeight, maxHeight } =
    useFlipBookDimensions();

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#1a1a1a] px-4 py-8">
      <HTMLFlipBook
        className="flip-book"
        style={{}}
        startPage={0}
        width={width}
        height={height}
        size="stretch"
        minWidth={minWidth}
        maxWidth={maxWidth}
        minHeight={minHeight}
        maxHeight={maxHeight}
        drawShadow
        flippingTime={800}
        usePortrait
        startZIndex={0}
        autoSize
        maxShadowOpacity={0.45}
        showCover
        mobileScrollSupport
        clickEventForward
        useMouseEvents
        swipeDistance={30}
        showPageCorners
        disableFlipByClick={false}
      >
        {children}
      </HTMLFlipBook>
    </div>
  );
}
