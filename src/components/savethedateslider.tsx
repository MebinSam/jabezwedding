import { useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

import dsc03031 from "../assets/abin1.jpeg";
// import dsc03216 from "../assets/DSC03216.JPG";
// import dsc03221 from "../assets/DSC03221.JPG";
import dsc03440 from "../assets/abin2.jpeg";
import dsc04650 from "../assets/abin3.jpeg";
import dsc05241 from "../assets/abin4.jpeg";
import dsc07010 from "../assets/abin5.jpeg";
import dsc08436 from "../assets/abin6.jpeg";
import dsc08464 from "../assets/abin7.jpeg";
import future from "../assets/abin8.jpeg"
import journey from "../assets/abin9.jpeg"
import abin10 from "../assets/abin10.jpeg"
import abin11 from "../assets/abin11.jpeg"
import abin12 from "../assets/abin12.jpeg"
import abin13 from "../assets/abin13.jpeg"

interface SlidePhoto {
  id: number;
  url: string;
  caption: string;
  tag: string;
}

const PHOTOS: SlidePhoto[] = [
  { id: 1, url: dsc03031, caption: "We said Yes!", tag: "Save the date" },
  { id: 2, url: future, caption: "A future together", tag: "Save the date" },
  { id: 3, url: journey, caption: "The Journey Begins", tag: "Save the date" },
  { id: 4, url: dsc03440, caption: "The Best Decision", tag: "Save the date" },
  { id: 5, url: dsc04650, caption: "Two bodies One soul", tag: "Two become one" },
  { id: 6, url: dsc05241, caption: "Forever begins", tag: "Save the date" },
  { id: 7, url: dsc07010, caption: "In his arms", tag: "Save the date" },
  { id: 8, url: dsc08436, caption: "Blessed Together", tag: "Save the date" },
  { id: 9, url: dsc08464, caption: "Our Forever", tag: "With Love" },
  { id: 10, url: abin10, caption: "Rooted in love", tag: "Gods Grace" },
  { id: 11, url: abin11, caption: "My safe place", tag: "With Love" },
  { id: 12, url: abin12, caption: "Heart to heart", tag: "With Love" },
  { id: 13, url: abin13, caption: "Our sweetest chapter", tag: "With Love" },
];

function getCircularOffset(index: number, currentIndex: number, total: number) {
  let diff = index - currentIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function SaveTheDateSlider({ dateText }: { dateText?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev: number) => (prev === 0 ? PHOTOS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev: number) => (prev === PHOTOS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full py-12 px-4 overflow-x-clip flex flex-col items-center">
      {/* Title */}
      <div className="text-center mb-4">
        <h2>Captured Moments</h2>
        <p className="sub mb-2">A glimpse of us</p>
        <div className="orn">✦ ✦ ✦</div>
      </div>

      {/* Card Stack Stage */}
      <div className="relative w-full max-w-sm md:max-w-md h-[420px] flex items-center justify-center">
        {PHOTOS.map((photo, index) => {
          const offset = getCircularOffset(index, currentIndex, PHOTOS.length);
          const absOffset = Math.abs(offset);

          // Keep active + immediate neighbors mounted so transitions stay smooth
          if (absOffset > 1.5) return null;

          const isActive = index === currentIndex;
          const isPrev = offset < 0 && absOffset <= 1.5;
          const isNext = offset > 0 && absOffset <= 1.5;

          const xPos = isActive ? 0 : offset > 0 ? 78 : -78;
          const scaleVal = isActive ? 1 : 0.88;
          const opacityVal = isActive ? 1 : 0.45;

          return (
            <motion.div
              key={photo.id}
              className="absolute w-72 h-96 md:w-80 md:h-[400px] rounded-2xl overflow-hidden shadow-lg cursor-pointer select-none will-change-transform"
              style={{
                zIndex: isActive ? 30 : 15,
                touchAction: "pan-y",
              }}
              initial={false}
              animate={{
                x: xPos,
                scale: scaleVal,
                opacity: opacityVal,
              }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 32,
                mass: 0.6,
              }}
              onClick={() => {
                if (isPrev) prevSlide();
                else if (isNext) nextSlide();
              }}
              drag={isActive ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.x < -40 || info.velocity.x < -350) {
                  nextSlide();
                } else if (info.offset.x > 40 || info.velocity.x > 350) {
                  prevSlide();
                }
              }}
            >
              <img
                src={photo.url}
                alt={photo.caption}
                loading={absOffset <= 1 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="w-full h-full object-cover pointer-events-none"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="inline-flex items-center gap-1.5 text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/45 w-max mb-1 text-amber-200">
                  <Heart className="size-3 fill-amber-200" /> {photo.tag}
                </span>
                <h3 className="text-xl font-serif tracking-wide">
                  {photo.caption}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Controls & Pagination Dots */}
      <div className="flex items-center gap-6 mt-6">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous image"
          className="size-10 rounded-full border border-border/60 bg-background/80 backdrop-blur-md flex items-center justify-center shadow hover:scale-105 active:scale-95 transition"
        >
          <ChevronLeft className="size-5 text-foreground" />
        </button>

        <div className="flex gap-2">
          {PHOTOS.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-200 ${
                currentIndex === i
                  ? "w-6 bg-amber-600"
                  : "w-2 bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next image"
          className="size-10 rounded-full border border-border/60 bg-background/80 backdrop-blur-md flex items-center justify-center shadow hover:scale-105 active:scale-95 transition"
        >
          <ChevronRight className="size-5 text-foreground" />
        </button>
      </div>
    </section>
  );
}