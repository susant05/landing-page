"use client"

import { Zap, Users, Shield, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Performance",
    description:
      "Experience blazing-fast speeds with optimized workflows that keep your team moving forward without delays.",
  },
  {
    icon: Users,
    title: "Seamless Collaboration",
    description:
      "Work together effortlessly with real-time updates, shared workspaces, and intuitive team communication tools.",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description:
      "Your data is protected with bank-level encryption, advanced access controls, and continuous security monitoring.",
  },
  {
    icon: TrendingUp,
    title: "Smart Analytics & Insights",
    description:
      "Make data-driven decisions with powerful analytics that reveal actionable insights and growth opportunities.",
  },
]

export default function FeaturesSection() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Everything you need to excel
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Powerful features designed to help modern teams work smarter, collaborate better, and achieve more together.
          </p>
        </div>

        {/* Features grid */}
        <div className="mt-16 grid gap-6 sm:mt-20 sm:grid-cols-2 lg:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-border hover:bg-card/80 hover:shadow-lg"
            >
              {/* Glass effect overlay */}
              <div className="pointer-events-none absolute inset-0 bg-white/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Content */}
              <div className="relative">
                {/* Icon container with gradient */}
                <div className="mb-6 inline-flex rounded-xl bg-accent/10 p-3 transition-all duration-300 group-hover:bg-accent/15 group-hover:scale-110">
                  <feature.icon className="h-6 w-6 text-accent" strokeWidth={2} />
                </div>

                {/* Text content */}
                <h3 className="mb-3 text-xl font-semibold text-foreground sm:text-2xl">{feature.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
