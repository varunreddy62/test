import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  GraduationCap,
  Users,
  Building2,
  Briefcase,
  School,
  Rocket,
  CheckCircle2,
  Lightbulb,
  Globe,
  Award,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            <div className="flex flex-col justify-center">
              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Building Skilled Talent. Powering Businesses with Technology & AI.
              </h1>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                We operate across education, talent deployment, and AI-driven business growth to create real-world
                outcomes.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/nowrise">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Explore Training Programs
                  </Button>
                </Link>
                <Link href="/talent">
                  <Button size="lg" variant="outline">
                    Hire Talent
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline">
                    Talk to Us
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="relative">
                <div className="absolute -right-4 top-20 flex size-24 items-center justify-center rounded-2xl bg-secondary shadow-lg">
                  <span className="text-sm font-semibold">EdTech</span>
                </div>
                <div className="absolute right-40 top-8 rounded-full bg-primary/10 p-3">
                  <Sparkles className="size-6 text-primary" />
                </div>
                <div className="flex size-64 items-center justify-center rounded-full bg-secondary/30">
                  <div className="flex size-48 items-center justify-center rounded-full bg-card shadow-xl">
                    <div className="flex size-32 items-center justify-center rounded-full bg-foreground text-background">
                      <TrendingUp className="size-16" />
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 left-8 rounded-full bg-primary p-3">
                  <Target className="size-6 text-primary-foreground" />
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-secondary p-3">
                <Shield className="size-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">10,000+</p>
                <p className="text-sm text-muted-foreground">Private Limited Company</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-secondary p-3">
                <Sparkles className="size-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">ECCE/ILN</p>
                <p className="text-sm text-muted-foreground">Education & Talent</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-secondary p-3">
                <Target className="size-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">FINCERTIS</p>
                <p className="text-sm text-muted-foreground">Industry Aligned</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-secondary p-3">
                <TrendingUp className="size-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">SOLUTIONS</p>
                <p className="text-sm text-muted-foreground">AI & Business Growth</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Verticals */}
      <section className="bg-secondary/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Core Verticals</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Bridging the gap between learning and earning through integrated solutions.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Card className="border-0 bg-card shadow-lg transition-shadow hover:shadow-xl">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <GraduationCap className="size-6 text-primary" />
                </div>
                <CardTitle>Education & Skill Development</CardTitle>
                <CardDescription>
                  Training, apprentships, and placement support through NowRise Institute to build industry-ready
                  professionals.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/nowrise" className="text-sm font-medium text-primary hover:underline">
                  Explore NowRise →
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 bg-card shadow-lg transition-shadow hover:shadow-xl">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Users className="size-6 text-primary" />
                </div>
                <CardTitle>Talent & Resource Solutions</CardTitle>
                <CardDescription>
                  Interns, freelancers, trainers, and resource outsourcing for businesses looking to scale efficiently.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/talent" className="text-sm font-medium text-primary hover:underline">
                  Hire Talent →
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 bg-card shadow-lg transition-shadow hover:shadow-xl">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Rocket className="size-6 text-primary" />
                </div>
                <CardTitle>AI, Consulting & Growth</CardTitle>
                <CardDescription>
                  AI marketing, automation, and business consulting to drive transformation and revenue.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/ai-growth" className="text-sm font-medium text-primary hover:underline">
                  Book Consultation →
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Ecosystem Flow */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">The Ecosystem Flow</h2>
            <p className="mt-4 text-lg text-muted-foreground">How we connect potential to performance.</p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10">
                <School className="size-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">1. Train Talent</h3>
              <p className="text-sm text-muted-foreground">Foundational & Advanced skills</p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10">
                <Briefcase className="size-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">2. Apply Projects</h3>
              <p className="text-sm text-muted-foreground">Real-world implementation</p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10">
                <Building2 className="size-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">3. Deploy</h3>
              <p className="text-sm text-muted-foreground">Placement & Freelancing</p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10">
                <TrendingUp className="size-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">4. Grow with AI</h3>
              <p className="text-sm text-muted-foreground">Tech-driven Expansion</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-secondary/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight sm:text-4xl">Who We Serve</h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <Card className="border-0 bg-card text-center shadow-lg">
              <CardHeader>
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <GraduationCap className="size-6 text-primary" />
                </div>
                <CardTitle className="text-base">Students & Graduates</CardTitle>
              </CardHeader>
            </Card>

            <Card className="border-0 bg-card text-center shadow-lg">
              <CardHeader>
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Briefcase className="size-6 text-primary" />
                </div>
                <CardTitle className="text-base">Working Professionals</CardTitle>
              </CardHeader>
            </Card>

            <Card className="border-0 bg-card text-center shadow-lg">
              <CardHeader>
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Rocket className="size-6 text-primary" />
                </div>
                <CardTitle className="text-base">Startups & SMEs</CardTitle>
              </CardHeader>
            </Card>

            <Card className="border-0 bg-card text-center shadow-lg">
              <CardHeader>
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <School className="size-6 text-primary" />
                </div>
                <CardTitle className="text-base">Training Institutes</CardTitle>
              </CardHeader>
            </Card>

            <Card className="border-0 bg-card text-center shadow-lg">
              <CardHeader>
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Building2 className="size-6 text-primary" />
                </div>
                <CardTitle className="text-base">Growing Businesses</CardTitle>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="bg-foreground px-4 py-20 text-background sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Partner With Us?</h2>
              <p className="mt-4 text-lg text-background/80">
                We don't just teach or consult; we build end-to-end pathways for success in the digital economy.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex gap-3">
                  <CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Outcome-driven training</h3>
                    <p className="text-sm text-background/80">Focus on employability & results</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Globe className="mt-1 size-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Unified Ecosystem</h3>
                    <p className="text-sm text-background/80">Talent + Business + AI in one roof</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Lightbulb className="mt-1 size-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">AI-first approach</h3>
                    <p className="text-sm text-background/80">Leveraging latest tech today</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Award className="mt-1 size-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Scalable Engagement</h3>
                    <p className="text-sm text-background/80">Interns to full-time pros, or niche experts</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="absolute -right-8 -top-8 size-64 rounded-full bg-primary/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-center rounded-2xl bg-background/10 p-12 backdrop-blur">
                  <div className="text-center">
                    <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-primary">
                      <Target className="size-10 text-primary-foreground" />
                    </div>
                    <p className="text-xl font-semibold">Your growth partner in the AI age</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10">
            <Rocket className="size-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Built for Careers. Built for Businesses.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            If you are passionate about technology, education, and growth, we want to hear from you. Explore our open
            roles or send us a general application.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/nowrise">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Join NowRise Institute
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
