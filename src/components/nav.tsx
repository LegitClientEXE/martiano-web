"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight } from "@phosphor-icons/react"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { MenuToggle } from "@/components/ui/menu-toggle"
import { cn } from "@/lib/utils"

const links = [
  { label: "Services", href: "/#services" },
  { label: "Tarifs", href: "/#tarifs" },
  { label: "Process", href: "/#process" },
]

export function Nav() {
  const [open, setOpen] = React.useState(false)
  const [hidden, setHidden] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.85
      setHidden(window.scrollY > threshold)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          key="nav-root"
          initial={{ y: -120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -120, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          className="fixed top-0 left-0 right-0 z-50"
        >
          <nav className="mx-auto grid h-16 md:h-20 w-full max-w-[1600px] grid-cols-3 items-center px-4 md:px-8">
            {/* LEFT — section links (desktop) / burger (mobile) */}
            <div className="flex items-center gap-7">
              <div className="hidden lg:flex items-center gap-7">
                {links.map((link) => (
                  <NavLink key={link.href} href={link.href} pathname={pathname}>
                    {link.label}
                  </NavLink>
                ))}
              </div>

              {/* Mobile burger — left side */}
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <button
                    type="button"
                    aria-label="Menu"
                    className="lg:hidden flex size-9 items-center justify-center rounded-full border border-white/10 hover:border-white/30 text-white/80 hover:text-white transition-colors"
                  >
                    <MenuToggle
                      strokeWidth={2}
                      open={open}
                      onOpenChange={setOpen}
                      className="size-5"
                    />
                  </button>
                </SheetTrigger>

                <SheetContent
                  showClose={false}
                  side="left"
                  className="bg-background/90 backdrop-blur-2xl border-white/[0.05] gap-0"
                >
                  <div className="flex flex-col gap-1 px-4 pt-16 pb-6">
                    {links.map((link) => (
                      <SheetClose asChild key={link.href}>
                        <Link
                          href={link.href}
                          className="px-2 py-2.5 text-[15px] font-medium text-white/80 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                    <SheetClose asChild>
                      <Link
                        href="/devis"
                        className="px-2 py-2.5 text-[15px] font-medium text-white/80 hover:text-white transition-colors"
                      >
                        Devis
                      </Link>
                    </SheetClose>
                  </div>

                  <div className="mt-auto border-t border-white/[0.05] px-4 py-5">
                    <SheetClose asChild>
                      <Link
                        href="/devis"
                        className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-white/80 hover:text-white transition-colors"
                      >
                        Demander un devis
                        <ArrowUpRight
                          weight="bold"
                          className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </SheetClose>
                    <a
                      href="mailto:Martianoweb@outlook.fr"
                      className="mt-3 block text-xs text-white/35 hover:text-white/70 transition-colors"
                    >
                      Martianoweb@outlook.fr
                    </a>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* CENTER — brand */}
            <Link
              href="/"
              aria-label="MartianoWeb — accueil"
              className="group justify-self-center flex items-center gap-3 leading-none text-white select-none"
            >
              <span
                className="text-[22px] md:text-[28px] lg:text-[34px] font-semibold uppercase whitespace-nowrap tracking-[0.08em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                Martiano Web
              </span>
            </Link>

            {/* RIGHT — Devis CTA */}
            <div className="justify-self-end flex items-center">
              <Link
                href="/devis"
                className="group hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-white/40 px-4 py-1.5 text-[13px] font-medium text-white/85 hover:text-white transition-colors"
              >
                Devis
                <ArrowUpRight
                  weight="bold"
                  className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function NavLink({
  href,
  pathname,
  children,
}: {
  href: string
  pathname: string
  children: React.ReactNode
}) {
  const isActive =
    href.startsWith("/#")
      ? false
      : pathname === href || (href !== "/" && pathname.startsWith(href))

  return (
    <Link
      href={href}
      className={cn(
        "group relative text-[14px] font-medium tracking-tight transition-colors py-2",
        isActive
          ? "text-white"
          : "text-white/65 hover:text-white",
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute -bottom-px left-0 right-0 h-px bg-white/50 origin-center transition-transform duration-300",
          isActive
            ? "scale-x-100"
            : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  )
}
