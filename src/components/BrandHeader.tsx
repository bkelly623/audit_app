import { BRAND } from "@/lib/config";
import Link from "next/link";

export function BrandHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-4 sm:px-6">
      <Link href="/" className="group flex flex-col">
        <span className="text-lg font-bold tracking-tight text-zinc-50 sm:text-xl">
          {BRAND.name}
          <span className="text-zinc-600"> // </span>
          <span className="text-emerald-400">AI Blueprint</span>
        </span>
        {!compact && (
          <span className="text-xs text-zinc-500">{BRAND.subtitle}</span>
        )}
      </Link>
      <a
        href={`tel:${BRAND.phone}`}
        className="hidden text-sm text-zinc-400 hover:text-emerald-400 sm:block"
      >
        {BRAND.phoneDisplay}
      </a>
    </header>
  );
}
