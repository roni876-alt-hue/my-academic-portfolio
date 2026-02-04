"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Bar */}
      <nav className="w-full border-b bg-background">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <span className="font-bold text-xl tracking-tight">MySite</span>
          <div className="flex gap-4">
            <Link href="/about">
              <Button variant="ghost" className="font-medium">
                About
              </Button>
            </Link>
            <Link href="/research">
              <Button variant="ghost" className="font-medium">
                Research
              </Button>
            </Link>
            <Link href="/blog">
              <Button variant="ghost" className="font-medium">
                Blog
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto flex flex-col items-center justify-center px-4 py-24">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-center">
          Bridging Theory and Code
        </h1>
        <p className="max-w-xl text-lg md:text-xl text-muted-foreground text-center">
          My mission is to connect cutting-edge research with robust, maintainable software. 
          I strive to translate theoretical breakthroughs into practical tools and share insights through writing and collaboration.
        </p>
      </main>
    </div>
  );
}