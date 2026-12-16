import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LayoutDashboard, Menu, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { NAV_LINKS } from "./nav";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-all duration-200",
        scrolled
          ? "border-outline-variant bg-surface-lowest/90 shadow-elev-1 backdrop-blur-md"
          : "border-outline-variant/50 bg-background/95 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />

        <nav
          className="hidden items-center gap-0.5 rounded-full border border-outline-variant/80 bg-surface-low/90 p-1 shadow-elev-1 xl:flex"
          aria-label="Main"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="whitespace-nowrap rounded-full px-2 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground 2xl:px-2.5"
              activeProps={{ className: "bg-surface-lowest text-primary shadow-elev-1 font-medium" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-1.5 md:flex">
          <Button variant="tonal" size="sm" className="rounded-full px-3" asChild>
            <Link to="/dashboard">
              <LayoutDashboard /> Dashboard
            </Link>
          </Button>
          <Button size="sm" className="rounded-full px-3 shadow-elev-1" asChild>
            <Link to="/advisor">
              <Sparkles /> AI Site Advisor
            </Link>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="ml-auto text-foreground md:ml-0 xl:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] rounded-r-[16px] border-0 bg-surface-low p-3">
            <SheetTitle className="px-4 pt-3 pb-4">
              <Logo />
            </SheetTitle>
            <nav className="flex flex-col gap-0.5" aria-label="Mobile">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="state-layer flex h-12 items-center rounded-full px-4 type-label-lg text-muted-foreground"
                  activeProps={{ className: "bg-primary-container text-on-primary-container" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-2 border-t border-outline-variant px-1 pt-6">
              <Button variant="tonal" asChild onClick={() => setOpen(false)}>
                <Link to="/dashboard">
                  <LayoutDashboard /> Dashboard View
                </Link>
              </Button>
              <Button variant="outline" asChild onClick={() => setOpen(false)}>
                <Link to="/contact">Request Area Audit</Link>
              </Button>
              <Button asChild onClick={() => setOpen(false)}>
                <Link to="/advisor">
                  <Sparkles /> AI Site Advisor
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
