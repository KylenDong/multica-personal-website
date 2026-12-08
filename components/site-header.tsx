import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader({
  className,
}: {
  className?: React.ComponentProps<"header">["className"]
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-20 border-b bg-background/90 backdrop-blur-sm",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col px-6 sm:px-8">
        <div className="flex h-16 items-baseline justify-between gap-6">
          <Link href="/" className="font-heading text-lg tracking-tight">
            {site.name}
            <span className="ml-2 align-middle text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
              {site.role}
            </span>
          </Link>
          <nav aria-label="Main" className="hidden gap-7 text-sm sm:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
        {/* Small screens get the full destination list under the brand. */}
        <nav
          aria-label="Main, compact"
          className="flex gap-6 pb-3 text-sm sm:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
