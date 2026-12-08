"use client";
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { useEffect, useRef } from "react";
import bannerAnimation from "../public/assets/background/banner.json";

const BannerPicture = () => {
  const animation = useRef<LottieRefCurrentProps | null>(null);

  function syncMotion() {
    const player = animation.current;
    if (!player) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      player.goToAndStop((player.getDuration(true) ?? 0) / 2, true);
    } else {
      player.play();
    }
  }

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  return (
    <Lottie
      className="h-[350px]  w-[w-[300px] md:w-[500px] md:h-[450px] my-4 md:mb-0"
      animationData={bannerAnimation}
      lottieRef={animation}
      onDOMLoaded={syncMotion}
      aria-hidden="true"
    />
  );
};

export default BannerPicture;
