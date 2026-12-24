import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]",
            tone === "dark" ? "text-[#D8B26E]" : "text-[#8C5C14]"
          )}
        >
          <span
            className={cn(
              "inline-block h-[2px] w-5 rounded-full",
              tone === "dark" ? "bg-[#D8B26E]" : "bg-[#C98A2E]"
            )}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-[40px]",
          tone === "dark" ? "text-white" : "text-[#1A3C34]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            tone === "dark" ? "text-[#D9E2DC]" : "text-[#525B56]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
