import { UserButton } from "@daveyplate/better-auth-ui";
import Link from "next/link";

import { ModeToggle } from "@/components/mode-toggle";
import Image from "next/image";

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-12 justify-between border-b bg-background/60 px-safe-or-4 backdrop-blur md:h-14 md:px-safe-or-6">
      <Link href="/" className="flex items-center gap-2 px-4">
        <Image
          src="/images/branding/icon-transparent.png"
          alt="Logo"
          width={32}
          height={32}
        />
        <span className="font-medium text-yellow-800">Skillsfarm</span>
      </Link>

      <div className="flex items-center gap-2">
        <ModeToggle />
        <UserButton size="icon" />
      </div>
    </header>
  );
}
