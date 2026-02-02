'use client';

import Navbar from "@/components/layout/navbar";
import Hero from "@/components/landing/hero";
import TemplatesGrid from "@/components/landing/templates-grid";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-zinc-50">
      <Navbar variant="light" />
      <Hero />
      <section id="templates" className="py-16 px-8">
        <TemplatesGrid />
      </section>
    </div>
  );
}
