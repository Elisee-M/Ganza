import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "header" | "footer";
  className?: string;
}

export function Logo({ variant = "header", className }: LogoProps) {
  if (variant === "footer") {
    return (
      <Link href="/" className={className} aria-label="HMARC home">
        <span className="inline-block rounded-[14px] bg-white px-4 py-3">
          <Image
            src="/brand/hmarcs-logo.png"
            alt="HMARC — Computer Sales & Accessories"
            width={1600}
            height={533}
            className="h-auto w-full max-w-[280px]"
          />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 ${className ?? ""}`}
      aria-label="HMARC home"
    >
      <Image
        src="/brand/hmarcs-mark.png"
        alt=""
        width={900}
        height={1016}
        className="h-10 w-auto"
        priority
      />
      <span className="font-sans text-xl font-extrabold leading-none tracking-tight text-ink">
        HMARC
      </span>
    </Link>
  );
}
