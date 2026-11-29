import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LegalFooter } from "@/components/legal-footer";

export default function TermsPage() {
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

        <header className="mb-14 max-w-2xl space-y-4">
          <h1 className="font-editorial text-3xl font-medium tracking-tight text-foreground md:text-4xl">
            Terms and Conditions
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Terms governing your use of Zenith for residential, commercial, and industrial solar
            planning.
          </p>
          <p className="text-xs text-muted-foreground">Updated November 2026</p>
        </header>

        <div className="divide-y divide-tile-border border-y border-tile-border">
          <section className="space-y-3 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
              Purpose of the tool
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Zenith is a solar planning tool for homeowners, site planners, and facility managers.
              All sunlight estimates, panel counts, battery sizes, and payback schedules are
              preliminary planning figures. Product background is on{" "}
              <Link
                href="/about"
                className="font-medium text-foreground underline decoration-[#F59E0B]/50 underline-offset-[3px] hover:decoration-[#18181B]"
              >
                About
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
              Not a substitute for on-site engineering or tax advice
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Zenith does not replace a physical roof inspection, a stamped electrical design, or
              formal tax advice. Before purchasing hardware or signing an installation contract,
              confirm:
            </p>
            <ul className="space-y-2 pt-1 text-sm leading-relaxed text-muted-foreground">
              <li>
                Roof structural load capacity and local shading from trees, vents, or neighboring
                buildings.
              </li>
              <li>Compliance with local electrical, fire, and utility interconnection codes.</li>
              <li>
                Current eligibility rules for government subsidies, tax credits, and net-metering
                tariffs with your utility or tax advisor.
              </li>
            </ul>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Physical checks and incentive caveats are spelled out in{" "}
              <Link
                href="/disclaimer"
                className="font-medium text-foreground underline decoration-[#F59E0B]/50 underline-offset-[3px] hover:decoration-[#18181B]"
              >
                Methodology
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
              Fair use and API keys
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li>
                Requests on Zenith&apos;s shared Gemini key have an hourly limit per IP address and a
                daily limit set by Google. When a limit is reached, written explanations and Solar
                Guide answers are unavailable; calculated figures still work.
              </li>
              <li>
                You can add your own Google Gemini API key in Preferences. You are responsible for
                its use and any charges under Google&apos;s terms.
              </li>
              <li>
                Do not submit personal or confidential information, try to bypass limits, or send
                automated traffic that degrades the service for others.
              </li>
            </ul>
            <p className="text-sm leading-relaxed text-muted-foreground">
              How keys and coordinates are handled is described in the{" "}
              <Link
                href="/privacy"
                className="font-medium text-foreground underline decoration-[#F59E0B]/50 underline-offset-[3px] hover:decoration-[#18181B]"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
              Availability
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Zenith is a side project hosted on free services. It can pause when idle and take
              up to a minute to start, may be unavailable at times, and its memory caches reset on
              restart. Saved sites stay in your browser and are not affected by server restarts.
            </p>
          </section>

          <section className="space-y-3 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
              Data sources and attribution
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li>
                Climate data: NASA Langley Research Center POWER Project (38-year satellite record).
              </li>
              <li>
                Reference guides: Zenith&apos;s own summaries of public sources such as the
                International Renewable Energy Agency (IRENA) and the National Renewable Energy
                Laboratory (NREL).
              </li>
              <li>
                Map imagery: Esri, Maxar, Earthstar Geographics. Place search: OpenStreetMap
                Nominatim.
              </li>
              <li>Written explanations and answers: Google Gemini.</li>
            </ul>
          </section>

          <section className="space-y-3 py-12">
            <h2 className="text-xl font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
              Limitation of liability
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Zenith is provided as-is without warranties of any kind, including accuracy,
              availability, or fitness for a purpose. It is not financial, tax, legal, or
              engineering advice. The authors and contributors are not liable for financial losses,
              equipment costs, or property damage resulting from decisions made using these
              estimates.
            </p>
          </section>

          <section className="py-12">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl space-y-3">
                <h2 className="text-lg font-semibold tracking-tight text-foreground underline decoration-[#F59E0B]/70 decoration-2 underline-offset-[6px]">
                  Related
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  What stays in your browser, and how estimates are produced before a physical site
                  check.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Button asChild variant="outline" size="sm">
                  <Link href="/privacy">Privacy Policy</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href="/disclaimer">Methodology</Link>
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
