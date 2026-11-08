import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  /** Invert the logo to white for dark backgrounds. */
  light?: boolean;
}

/** The Quick. logo, linking to the home page. */
export default function Logo({ className = "h-8", light = false }: LogoProps) {
  return (
    <Link href="/#home" aria-label="Quick. - back to the top" className="inline-flex shrink-0 items-center">
      <Image
        src="/images/logo.svg"
        alt="Quick."
        width={108}
        height={37}
        unoptimized
        priority
        className={`${className} w-auto ${light ? "brightness-0 invert" : ""}`}
      />
    </Link>
  );
}
