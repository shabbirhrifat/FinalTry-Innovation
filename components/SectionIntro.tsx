import SectionHeading from "./SectionHeading";

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  backgroundText: string;
  as?: "h1" | "h2";
};

export default function SectionIntro({
  eyebrow,
  title,
  description,
  backgroundText,
  as = "h2",
}: SectionIntroProps) {
  return (
    <header>
      <div className="relative">
        <SectionHeading
          foreGroundText={title}
          backgroundText={backgroundText}
          as={as}
          foreGroundClassName="px-4 text-balance text-3xl md:text-4xl lg:text-5xl opacity-100 dark:opacity-100"
        />
        <p className="absolute inset-x-4 top-5 text-center text-sm font-semibold tracking-wide text-foreground">
          {eyebrow}
        </p>
      </div>
      <p className="mx-auto -mt-6 mb-8 max-w-2xl px-4 text-center text-pretty text-gray-700 dark:text-zinc-300">
        {description}
      </p>
    </header>
  );
}
