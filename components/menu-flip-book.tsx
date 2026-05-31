"use client";

import { MENU_IMAGE_BREAKPOINT, useShowMenuImages } from "@/hooks/use-show-menu-images";
import dynamic from "next/dynamic";
import {
  Children,
  forwardRef,
  isValidElement,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

const HTMLFlipBook = dynamic(() => import("react-pageflip"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#2d3e2d]" aria-hidden />,
});

const PAGE_ASPECT_RATIO = 600 / 800;
const VIEWPORT_MARGIN = 8;
const VIEWPORT_MARGIN_MOBILE = 4;
const MIN_PAGE_WIDTH = 280;
const MIN_PAGE_WIDTH_MOBILE = 260;
const MIN_PAGE_HEIGHT = 380;
const MIN_PAGE_HEIGHT_MOBILE = 320;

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
  const isMobile = viewportWidth < MENU_IMAGE_BREAKPOINT;
  const margin = isMobile ? VIEWPORT_MARGIN_MOBILE : VIEWPORT_MARGIN;
  const minPageWidth = isMobile ? MIN_PAGE_WIDTH_MOBILE : MIN_PAGE_WIDTH;
  const minPageHeight = isMobile ? MIN_PAGE_HEIGHT_MOBILE : MIN_PAGE_HEIGHT;

  const availableWidth = Math.max(viewportWidth - margin, 0);
  const availableHeight = Math.max(viewportHeight - margin, 0);

  let pageWidth: number;
  let pageHeight: number;

  if (isMobile) {
    pageWidth = Math.max(minPageWidth, Math.floor(availableWidth));
    pageHeight = Math.floor(pageWidth / PAGE_ASPECT_RATIO);

    if (pageHeight > availableHeight) {
      pageHeight = Math.max(minPageHeight, Math.floor(availableHeight));
      pageWidth = Math.floor(pageHeight * PAGE_ASPECT_RATIO);
    }
  } else {
    pageHeight = Math.max(minPageHeight, Math.floor(availableHeight));
    pageWidth = Math.floor(pageHeight * PAGE_ASPECT_RATIO);

    if (pageWidth * 2 > availableWidth) {
      pageWidth = Math.max(minPageWidth, Math.floor(availableWidth / 2));
      pageHeight = Math.max(
        minPageHeight,
        Math.floor(pageWidth / PAGE_ASPECT_RATIO),
      );
    }
  }

  pageWidth = Math.max(minPageWidth, pageWidth);
  pageHeight = Math.max(minPageHeight, pageHeight);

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
  { children: ReactNode; className?: string; imagePage?: boolean }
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

function isImageFlipPage(child: ReactElement): boolean {
  return (child.props as { imagePage?: boolean }).imagePage === true;
}

function buildBookPages(children: ReactNode, showImages: boolean): ReactNode[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement(child)) {
      return [];
    }

    if (isImageFlipPage(child) && !showImages) {
      return [];
    }

    return [child];
  });
}

type MenuFlipBookProps = {
  children: ReactNode;
};

export function MenuFlipBook({ children }: MenuFlipBookProps) {
  const showImages = useShowMenuImages();
  const { width, height, minWidth, maxWidth, minHeight, maxHeight } =
    useFlipBookDimensions();
  const bookPages = useMemo(
    () => buildBookPages(children, showImages),
    [children, showImages],
  );

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
      <HTMLFlipBook
        key={showImages ? "menu-with-images" : "menu-mobile"}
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
        {bookPages}
      </HTMLFlipBook>
    </div>
  );
}
