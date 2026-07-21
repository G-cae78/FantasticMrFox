"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Slide = { src: string; alt: string };

type ImageCarouselProps = {
  images: Slide[];
  interval?: number;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Auto-advancing, swipeable image carousel. Positions are computed from
 * the container's *measured pixel width* rather than CSS percentages —
 * percentage-based transforms on a multi-slide flex track are resolved
 * against different reference boxes depending on how width is set, which
 * is what let a sliver of the neighboring slide show at the edge. Each
 * slide is also individually clipped so a scaled/zoomed image (see
 * imageClassName) can never bleed into its neighbor.
 */
export default function ImageCarousel({
  images,
  interval = 4000,
  className = "",
  imageClassName = "",
  priority = false,
  sizes = "(max-width: 1024px) 90vw, 600px",
}: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [width, setWidth] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<number | null>(null);
  const activePointerIdRef = useRef<number | null>(null);

  // Measure the container's real pixel width, and keep it in sync on resize.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w) setWidth(w);
    });
    observer.observe(el);
    setWidth(el.getBoundingClientRect().width);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (images.length <= 1 || isDragging) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(id);
  }, [images.length, interval, isDragging]);

  useEffect(() => {
    if (index >= images.length) setIndex(0);
  }, [index, images.length]);

  function finishDrag() {
    if (dragStartRef.current === null) return;

    const threshold = 60;
    if (dragOffset > threshold) {
      setIndex((current) => (current - 1 + images.length) % images.length);
    } else if (dragOffset < -threshold) {
      setIndex((current) => (current + 1) % images.length);
    }

    dragStartRef.current = null;
    activePointerIdRef.current = null;
    setDragOffset(0);
    setIsDragging(false);
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (images.length <= 1) return;
    dragStartRef.current = event.clientX;
    activePointerIdRef.current = event.pointerId;
    setIsDragging(true);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging || dragStartRef.current === null) return;
    if (activePointerIdRef.current !== event.pointerId) return;
    setDragOffset(event.clientX - dragStartRef.current);
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (activePointerIdRef.current !== event.pointerId) return;
    finishDrag();
  }

  function handlePointerCancel(event: React.PointerEvent<HTMLDivElement>) {
    if (activePointerIdRef.current !== event.pointerId) return;
    dragStartRef.current = null;
    activePointerIdRef.current = null;
    setDragOffset(0);
    setIsDragging(false);
  }

  // Pixel-exact offset: -index slides over, in real px, plus live drag delta.
  const offsetPx = -index * width + dragOffset;

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden touch-pan-y ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onPointerLeave={handlePointerCancel}
    >
      <div
        className={`flex h-full ${isDragging ? "transition-none" : "transition-transform duration-500 ease-out"}`}
        style={{
          width: width ? `${width * images.length}px` : "100%",
          transform: `translate3d(${offsetPx}px, 0, 0)`,
        }}
      >
        {images.map((img, i) => (
          <div
            key={img.src}
            className="relative h-full shrink-0 grow-0 overflow-hidden"
            style={{ width: width ? `${width}px` : "100%" }}
            aria-hidden={i !== index}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={sizes}
              className={`object-cover ${imageClassName}`}
              priority={priority && i === 0}
            />
          </div>
        ))}
      </div>
    </div>
  );
}