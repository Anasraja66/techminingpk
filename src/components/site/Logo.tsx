import { Link } from "@tanstack/react-router";

import iconImg from "@/assets/techmining-icon.png";
import logoImg from "@/assets/techmining-logo.png";

export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <img
      src={iconImg}
      alt=""
      aria-hidden="true"
      className={`object-contain ${className}`}
    />
  );
}

export function Logo() {
  return (
    <Link
      to="/"
      className="flex shrink-0 items-center rounded-lg py-1 pr-1"
      aria-label="TechMining Global home"
    >
      <img
        src={logoImg}
        alt="TechMining Global"
        width={935}
        height={200}
        className="h-8 w-auto max-w-[175px] object-contain sm:h-9 sm:max-w-[215px]"
      />
    </Link>
  );
}
