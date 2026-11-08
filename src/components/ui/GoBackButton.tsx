"use client";

import { useRouter } from "next/navigation";

interface GoBackButtonProps {
  className?: string;
}

/** Outlined button that returns to the previous page (or to the home page when there is none). */
export default function GoBackButton({ className = "" }: GoBackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    // history.length is 1 when the visitor opened this URL directly
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`cursor-pointer rounded-full border-2 border-ink/15 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand active:scale-95 ${className}`}
    >
      Go back
    </button>
  );
}
