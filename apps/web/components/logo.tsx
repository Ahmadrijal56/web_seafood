import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ variant = "color", className }: { variant?: "color" | "white"; className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center overflow-visible", className)}
      aria-label="Syauqi Fresh Seafood — Beranda"
    >
      <Image
        src={variant === "white" ? "/brand/logo-white.png" : "/brand/logo.png"}
        alt="Syauqi Fresh Seafood"
        width={575}
        height={506}
        priority
        className="h-full w-auto max-w-none object-contain object-left"
      />
    </Link>
  );
}
