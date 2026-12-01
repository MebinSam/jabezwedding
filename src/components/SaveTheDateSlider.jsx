import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

import dsc03031 from "../assets/DSC03031.jpg";
import dsc03216 from "../assets/DSC03216.JPG";
import dsc03221 from "../assets/DSC03221.JPG";
import dsc03440 from "../assets/DSC03440.jpg";
import dsc04650 from "../assets/DSC04650.JPG";
import dsc05241 from "../assets/DSC05241.JPG";
import dsc07010 from "../assets/DSC07010.jpg";
import dsc08436 from "../assets/DSC08436.jpg";
import dsc08464 from "../assets/DSC08464.jpg";

export function SaveTheDateSlider({ dateText = "7 December 2026" }) {
  const photos = [
    { id: 1, url: dsc03031, caption: "We said Yes!", tag: "Engagement" },
    { id: 2, url: dsc03216, caption: "A future together", tag: "Save the date" },
    { id: 3, url: dsc03221, caption: "The Journey Begins", tag: "Save the date" },
    { id: 4, url: dsc03440, caption: "Love before Christ", tag: "Engagement" },
    { id: 5, url: dsc04650, caption: "Two bodies One soul", tag: "Two become one" },
    { id: 6, url: dsc05241, caption: "Forever begins", tag: "Save the date" },
    { id: 7, url: dsc07010, caption: "In his arms", tag: "Engagement" },
    { id: 8, url: dsc08436, caption: "Blessed Together", tag: "Engagement" },
    { id: 9, url: dsc08464, caption: "Our Forever", tag: "With Love " },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Pre-decode all images once so swiping never stalls on main-thread JPEG decoding
  useEffect(() => {
    photos.forEach((p) => {
      const img = new Image();
      img.src = p.url;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="moments"
      className="relative w-full overflow-hidden flex flex-col items-center bg-gradient-to-b from-white via-[#faf7ff] to-white"
    >
      {/* Title */}
      <div className="text-center mb-4">
        <h2>Captured Moments</h2>
        <p className="sub mb-2">A glimpse of us</p>
        <div className="orn">✦ ✦ ✦</div>
      </div>

      {/* 3D Stack Stage */}
      <div className="relative w-full h-[390px] flex items-center justify-center [perspective:1200px]">
        {photos.map((photo, index) => {
          let offset = index - currentIndex;
          if (offset < -Math.floor(photos.length / 2)) offset += photos.length;
          if (offset > Math.floor(photos.length / 2)) offset -= photos.length;

          const isActive = offset === 0;
          const isPrev = offset === -1;
          const isNext = offset === 1;
          const isVisible = Math.abs(offset) <= 1;

          return (
            <motion.div
              key={photo.id}
              className="absolute w-[250px] h-[340px] sm:w-[276px] sm:h-[372px] rounded-2xl overflow-hidden shadow-[0_16px_34px_rgba(107,63,160,0.22)] border border-solid border-[#e9ddf7] cursor-pointer select-none origin-bottom will-change-transform"
              style={{
                zIndex: isActive ? 30 : isVisible ? 10 : 0,
                pointerEvents: isVisible ? "auto" : "none",
              }}
              initial={false}
              animate={{
                x: isVisible ? offset * 86 : offset < 0 ? -150 : 150,
                scale: isActive ? 1 : isVisible ? 0.85 : 0.72,
                rotateY: isVisible ? offset * -15 : 0,
                opacity: isActive ? 1 : isVisible ? 0.55 : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 30,
                mass: 0.8,
              }}
              onClick={() => {
                if (isPrev) prevSlide();
                if (isNext) nextSlide();
              }}
              drag={isActive ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -40 || info.velocity.x < -300) nextSlide();
                else if (info.offset.x > 40 || info.velocity.x > 300) prevSlide();
              }}
            >
              {/* Photo Image */}
              <img
                src={photo.url}
                alt={photo.caption}
                decoding="async"
                className="w-full h-full object-cover pointer-events-none block"
              />

              {/* Gradient Overlay & Text Details */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a1247]/85 via-[#2a1247]/20 to-transparent flex flex-col justify-end items-start text-left p-5 text-white">
                <span className="inline-flex items-center gap-1.5 text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#3b1f63]/85 border border-solid border-[#c9a96a]/50 w-max mb-1.5 text-[#f6ecff]">
                  <Heart className="size-3 fill-[#c9a96a] text-[#c9a96a]" /> {photo.tag}
                </span>
                <h3
                  className="m-0 text-2xl font-medium tracking-wide text-white"
                  style={{ fontFamily: '"Cormorant Garamond", serif' }}
                >
                  {photo.caption}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Controls & Pagination Dots */}
      <div className="flex items-center gap-5 mt-5">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous image"
          className="size-10 p-0 rounded-full border border-solid border-[#d4c0ee] bg-white text-[#6b3fa0] flex items-center justify-center shadow-[0_6px_16px_rgba(107,63,160,0.16)] cursor-pointer hover:scale-105 active:scale-95 transition"
        >
          <ChevronLeft className="size-5" />
        </button>

        {/* Indicator dots */}
        <div className="flex items-center gap-1.5">
          {photos.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentIndex(i)}
              aria-label={`View photo ${i + 1}`}
              className={`h-2 p-0 border-0 rounded-full cursor-pointer transition-all duration-300 ${
                currentIndex === i ? "w-6 bg-[#6b3fa0]" : "w-2 bg-[#cbb0ea]/70"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next image"
          className="size-10 p-0 rounded-full border border-solid border-[#d4c0ee] bg-white text-[#6b3fa0] flex items-center justify-center shadow-[0_6px_16px_rgba(107,63,160,0.16)] cursor-pointer hover:scale-105 active:scale-95 transition"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
}

export default SaveTheDateSlider;
