import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  /** Always use the light-text version, for permanently dark backgrounds such as the footer. */
  onDark?: boolean;
}

/**
 * The Quick. logo, linking to the home page.
 * Two versions exist (dark text for light mode, light text for dark mode); CSS shows the right one.
 */
export default function Logo({ className = "h-8", onDark = false }: LogoProps) {
  const size = { width: 108, height: 37, unoptimized: true as const };

  return (
    <Link href="/#home" aria-label="Quick. - back to the top" className="inline-flex shrink-0 items-center">
      {!onDark && (
        <Image src="/images/logo.svg" alt="Quick." priority {...size} className={`${className} w-auto dark:hidden`} />
      )}
      <Image
        src="/images/logo-dark.svg"
        alt={onDark ? "Quick." : ""}
        priority
        {...size}
        className={`${className} w-auto ${onDark ? "" : "hidden dark:block"}`}
      />
    </Link>
  );
}
