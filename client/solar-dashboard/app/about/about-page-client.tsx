"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LegalFooter } from "@/components/legal-footer";

const WORKFLOW = [
  {
    title: "Pin your roof or site",
    body: (
      <>
        Choose a location on the map. Enter your{" "}
        <strong className="font-semibold text-foreground">monthly electric bill</strong> or
        target system size, then pick{" "}
        <strong className="font-semibold text-foreground">grid-tied</strong> or{" "}
        <strong className="font-semibold text-foreground">battery-backed</strong>.
      </>
    ),
  },
  {
    title: "Run the solar and cost check",
    body: (
      <>
        Zenith reads{" "}
        <strong className="font-semibold text-foreground">38 years</strong> of NASA satellite
        climate data, estimates daily sunlight, sizes the array, applies subsidies, and shows{" "}
        <strong className="font-semibold text-foreground">25-year payback</strong>.
      </>
    ),
  },
  {
    title: "Compare runs and check sources",
    body: (
      <>
        Save sites in your browser, try different setups as new runs, and read explanations
        grounded in{" "}
        <strong className="font-semibold text-foreground">engineering and policy sources</strong>.
      </>
    ),
  },
] as const;

const FEATURES = [
  {
    title: "Inline comparison",
    body: (
      <>
        On a saved site with more than one run,{" "}
        <strong className="font-semibold text-foreground">Compare Runs</strong> overlays
        generation and payback charts and shows side-by-side diffs. Sites and runs stay in your
        browser.
      </>
    ),
  },
  {
    title: "38 years of data considered",
    body: (
      <>
        Each analysis pulls{" "}
        <strong className="font-semibold text-foreground">NASA POWER</strong> climatology for the
        pin: long-term monthly sunlight, temperature, humidity, and wind. That is a climate
        average, not a day-ahead forecast.
      </>
    ),
  },
  {
    title: "25 years of cashflow planned out",
    body: (
      <>
        Year-by-year bill savings versus net system cost, including degradation and a{" "}
        <strong className="font-semibold text-foreground">year-12 battery replacement</strong> when
        storage is on. Subsidies follow the rules for India, the US, or Europe when you select that
        region.
      </>
    ),
  },
  {
    title: "Bill and roof sizing",
    body: (
      <>
        <strong className="font-semibold text-foreground">Guided mode</strong> turns a monthly bill
        and available roof area into a recommended system size and panel count.{" "}
        <strong className="font-semibold text-foreground">Engineering mode</strong> lets you set
        capacity yourself.
      </>
    ),
  },
  {
    title: "Grounded explanations",
    body: (
      <>
        Written explanations and Solar Guide answers use cited knowledge-base material.{" "}
        <strong className="font-semibold text-foreground">kWh, cost, and payback</strong> come from
        the ML sunlight estimate and fixed financial formulas, not from the language model.
      </>
    ),
  },
] as const;

export default function AboutPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-10 pb-20 md:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
          <Button asChild variant="outline" size="sm">
            <Link href="/">
              <ArrowLeft data-icon="inline-start" />
              Home
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/dashboard">
              Open workspace
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>

        <header className="mb-14 w-full space-y-5">
          <h1 className="font-editorial text-3xl font-medium tracking-[-0.02em] text-foreground text-balance md:text-4xl">
            About Zenith
          </h1>
          <p className="max-w-none text-pretty text-base leading-[1.65] text-muted-foreground md:text-lg md:leading-relaxed">
            Zenith helps homeowners, business owners, and site planners evaluate solar
            installations with{" "}
            <em className="not-italic font-editorial italic text-foreground">
              transparent math
            </em>{" "}
            and{" "}
            <em className="not-italic font-editorial italic text-foreground">
              cited data sources
            </em>
            . It is a{" "}
            <strong className="font-semibold text-foreground">side project</strong>: the savings
            and payback figures are planning estimates under your stated assumptions, not a
            guarantee or a substitute for a licensed advisor or installer.
          </p>
        </header>

        <div className="divide-y divide-tile-border border-y border-tile-border">
          <section className="py-12">
            <h2 className="mb-10 text-xl font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
              How it works
            </h2>
            <div className="grid gap-10 md:grid-cols-3 md:gap-8">
              {WORKFLOW.map((step) => (
                <div key={step.title} className="space-y-3">
                  <h3 className="text-base font-semibold tracking-tight text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[5px]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="py-12">
            <h2 className="mb-10 text-xl font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
              Features
            </h2>
            <ul className="grid gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
              {FEATURES.map((item) => (
                <li key={item.title} className="space-y-3">
                  <h3 className="text-base font-semibold tracking-tight text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[5px]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="py-12">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl space-y-3">
                <h2 className="text-lg font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
                  Methodology and privacy
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  How the sunlight and cost math works, what still needs a{" "}
                  <strong className="font-semibold text-foreground">physical roof check</strong>,
                  and how saved sites stay in your browser.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Button asChild variant="outline" size="sm">
                  <Link href="/disclaimer">Methodology</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href="/privacy">Privacy Policy</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href="/terms">Terms</Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
      <LegalFooter />
    </div>
  );
}
