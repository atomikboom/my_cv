"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { profile } from "@/content/profile"

const navItems = [
  { name: "Profilo", href: "/" },
  { name: "Progetti", href: "/work" },
  { name: "Chi sono", href: "/about" },
  { name: "Contatti", href: "/contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/90 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.8)]">
      <div className="container h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg tracking-tight text-foreground">{profile.shortName}</Link>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm transition-colors",
                pathname === item.href
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button size="sm" asChild>
            <Link href="/contact">Contatti</Link>
          </Button>
        </div>

        <button className="md:hidden p-2 rounded-md border border-border bg-card text-foreground" onClick={() => setIsOpen((prev) => !prev)} aria-label="Menu mobile">
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container py-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-2 py-2 rounded-md text-sm",
                  pathname === item.href ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
