import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "header" | "footer";
  className?: string;
}

export function Logo({ variant = "header", className }: LogoProps) {
  if (variant === "footer") {
    return (
      <Link
        href="/"
        className={className}
        aria-label="Ganza Electronics home"
      >
        <span className="inline-block rounded-[14px] bg-cream px-4 py-3">
          <Image
            src="/brand/ganza-logo.png"
            alt="Ganza Electronics"
            width={136}
            height={136}
            className="h-24 w-auto"
          />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 ${className ?? ""}`}
      aria-label="Ganza Electronics home"
    >
      <Image
        src="/brand/ganza-mark.svg"
        alt=""
        width={40}
        height={40}
        className="size-9"
        priority
      />
      <span className="font-display text-lg font-semibold leading-tight tracking-[-0.01em] text-ink">
        Ganza
        <span className="block text-[0.62rem] font-sans font-semibold uppercase tracking-[0.18em] text-plum">
          Electronics
        </span>
      </span>
    </Link>
  );
}
