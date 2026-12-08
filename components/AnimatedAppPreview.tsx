import Image from "next/image";
import styles from "./AnimatedAppPreview.module.css";

type Screenshot = { src: string; alt: string };

type AnimatedAppPreviewProps = {
  label: string;
  screenshots: readonly [center: Screenshot, left: Screenshot, right: Screenshot];
  unoptimized?: boolean;
};

const positions = [
  { index: 1, position: "right-[29%]", animation: "motion-safe:animate-moveLeft" },
  { index: 0, position: "right-[15%] z-10", animation: "motion-safe:animate-scaleUp" },
  { index: 2, position: "right-[1%]", animation: "motion-safe:animate-moveRight" },
] as const;

export default function AnimatedAppPreview({
  label,
  screenshots,
  unoptimized,
}: AnimatedAppPreviewProps) {
  return (
    <section aria-label={label} className={styles.canvas}>
      {positions.map(({ index, position, animation }) => {
        const { src, alt } = screenshots[index];

        return (
          <div key={src} className={`absolute inset-y-[8%] w-[65%] ${position}`}>
            <Image
              className={`object-contain ${animation}`}
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 26vw, 59vw"
              unoptimized={unoptimized}
            />
          </div>
        );
      })}
    </section>
  );
}
