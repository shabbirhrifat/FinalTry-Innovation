"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { contactPath, projectsPath, teamPath } from "@/lib/site";
import { servicesPath } from "@/lib/services";
import { cn } from "@/lib/utils";
import Container from "./Container";
import { Button, buttonVariants } from "./ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: servicesPath, label: "Services" },
  { href: projectsPath, label: "Our Projects" },
  { href: teamPath, label: "Our Team" },
];

export default function Navbar({ sticky = false }: { sticky?: boolean }) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  };

  return (
    <nav aria-label="Primary" onKeyDown={onKeyDown} className={cn("z-40 w-full border-b bg-white text-black dark:bg-gray-900 dark:text-white", sticky ? "sticky top-0" : "relative")}>
      <Container>
        <div className="flex h-20 items-center justify-between gap-3 px-5 xl:px-0">
          <Link href="/" onClick={() => setOpen(false)} className={focusRing}>
            <Image src="/assets/brand/companyLogo.svg" width={160} height={160} alt="FinalTry Innovations home" />
          </Link>
          <ul className="hidden items-center gap-3 lg:flex xl:gap-6">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className={cn("whitespace-nowrap transition-colors hover:text-teal-800 dark:hover:text-primary", focusRing, pathname === href && "font-bold text-teal-800 dark:text-primary")}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-2 md:gap-4">
            <Button variant="outline" size="icon" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
              <Sun className="h-5 w-5 dark:hidden" aria-hidden="true" />
              <Moon className="hidden h-5 w-5 dark:block" aria-hidden="true" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Link
              href={contactPath}
              aria-current={pathname === contactPath ? "page" : undefined}
              className={cn(buttonVariants(), "hidden lg:inline-flex", focusRing, pathname === contactPath && "underline underline-offset-4")}
            >
              Contact Us
            </Link>
            <Button
              ref={menuButton}
              type="button"
              size="icon"
              variant="outline"
              className="lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-site-menu"
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
        <ul id="mobile-site-menu" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b bg-white px-5 py-3 shadow-md dark:bg-gray-900 lg:hidden">
          {[...links, { href: contactPath, label: "Contact Us" }].map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
                className={cn("block rounded-md px-3 py-2.5 hover:bg-primary/10", focusRing, pathname === href && "font-bold text-teal-800 dark:text-primary")}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
