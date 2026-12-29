import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"

export const Route = createFileRoute("/")({ component: App })

function App() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 py-16">
      <div className="absolute right-6 top-6 sm:right-8 sm:top-8">
        <ModeToggle />
      </div>

      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute left-1/2 top-1/2 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/60" />
        <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-muted/70 to-transparent" />
      </div>

      <section className="flex w-full max-w-3xl flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-6">
          <div className="rounded-full border border-border/80 bg-background/80 px-4 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur">
            Automatic profanity removal for spoken content
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Censur cleans audio without slowing down your workflow.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Detect profanity, censor it automatically, and ship podcasts, streams,
              and voice recordings with a clean final cut in minutes instead of hours.
            </p>
          </div>
        </div>

        <Button size="lg">
          Start censoring audio
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </section>
    </main>
  )
}
