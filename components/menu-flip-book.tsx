"use client";

import dynamic from "next/dynamic";
import { forwardRef, useEffect, useState, type ReactNode } from "react";

const HTMLFlipBook = dynamic(() => import("react-pageflip"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#2d3e2d]" aria-hidden />,
});

const PAGE_ASPECT_RATIO = 600 / 800;
const VIEWPORT_MARGIN = 8;
const MIN_PAGE_WIDTH = 280;
const MIN_PAGE_HEIGHT = 380;

export type FlipBookDimensions = {
  width: number;
  height: number;
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
};

function getViewportSize() {
  if (typeof window === "undefined") {
    return { width: 1200, height: 800 };
  }

  const viewport = window.visualViewport;

  return {
    width: viewport?.width ?? window.innerWidth,
    height: viewport?.height ?? window.innerHeight,
  };
}

function computeFlipBookDimensions(
  viewportWidth: number,
  viewportHeight: number,
): FlipBookDimensions {
  const availableWidth = Math.max(viewportWidth - VIEWPORT_MARGIN, 0);
  const availableHeight = Math.max(viewportHeight - VIEWPORT_MARGIN, 0);

  let pageHeight = Math.max(MIN_PAGE_HEIGHT, Math.floor(availableHeight));
  let pageWidth = Math.floor(pageHeight * PAGE_ASPECT_RATIO);

  if (pageWidth * 2 > availableWidth) {
    pageWidth = Math.max(MIN_PAGE_WIDTH, Math.floor(availableWidth / 2));
    pageHeight = Math.max(
      MIN_PAGE_HEIGHT,
      Math.floor(pageWidth / PAGE_ASPECT_RATIO),
    );
  }

  return {
    width: pageWidth,
    height: pageHeight,
    minWidth: pageWidth,
    maxWidth: pageWidth,
    minHeight: pageHeight,
    maxHeight: pageHeight,
  };
}

const DEFAULT_DIMENSIONS: FlipBookDimensions = {
  width: 600,
  height: 800,
  minWidth: 600,
  maxWidth: 600,
  minHeight: MIN_PAGE_HEIGHT,
  maxHeight: 800,
};

export function useFlipBookDimensions(): FlipBookDimensions {
  const [dimensions, setDimensions] = useState<FlipBookDimensions>(() => {
    if (typeof window === "undefined") {
      return DEFAULT_DIMENSIONS;
    }

    const { width, height } = getViewportSize();
    return computeFlipBookDimensions(width, height);
  });

  useEffect(() => {
    const updateDimensions = () => {
      const { width, height } = getViewportSize();
      setDimensions(computeFlipBookDimensions(width, height));
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    window.visualViewport?.addEventListener("resize", updateDimensions);
    window.visualViewport?.addEventListener("scroll", updateDimensions);

    return () => {
      window.removeEventListener("resize", updateDimensions);
      window.visualViewport?.removeEventListener("resize", updateDimensions);
      window.visualViewport?.removeEventListener("scroll", updateDimensions);
    };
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
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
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
