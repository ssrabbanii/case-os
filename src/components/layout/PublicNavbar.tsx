"use client";

import Link from "next/link";
import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            <Building2 className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-bold leading-none">CaseOS</p>
            <p className="mt-0.5 text-[11px] text-muted">
              Intelligent case operations
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
          <a href="#why" className="hover:text-foreground">
            Why CaseOS
          </a>
          <a href="#platform" className="hover:text-foreground">
            Platform
          </a>
          <a href="#outcomes" className="hover:text-foreground">
            Outcomes
          </a>
          <a href="#preview" className="hover:text-foreground">
            Preview
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#platform" className="hidden sm:block">
            <Button variant="secondary" size="sm">
              Explore Platform
            </Button>
          </Link>
          <Link href="/login">
            <Button size="sm">Enter Demo</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
