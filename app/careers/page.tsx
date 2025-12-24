import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Briefcase, Users, Lightbulb, Shield, TrendingUp, ArrowRight } from "lucide-react"

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            <div className="flex flex-col justify-center">
              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Build Your Career With Us
              </h1>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                Learn, grow, and work on real-world problems. Join a team dedicated to innovation and educational
                excellence.
              </p>
              <div className="mt-8">
                <Link href="#opportunities">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    View Openings
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="relative size-96 rounded-2xl bg-secondary/30 shadow-xl">
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <img
                    src="/placeholder.svg?height=400&width=600"
                    alt="Team collaboration"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Opportunities Section */}
      <section id="opportunities" className="bg-secondary/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Opportunities</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Find the role that fits your ambition. We are constantly looking for new talent to join our mission.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Card className="border-0 bg-card shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <GraduationCap className="size-6 text-primary" />
                </div>
                <CardTitle>Internships</CardTitle>
                <CardDescription>
                  Start your journey with hands-on experience in AI and business development. Perfect for students and
                  recent graduates.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href="#apply"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  Learn more <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 bg-card shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Briefcase className="size-6 text-primary" />
                </div>
                <CardTitle>Full-time roles</CardTitle>
                <CardDescription>
                  Take ownership of projects and drive growth. We offer competitive packages for experienced
                  professionals.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href="#apply"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  See open positions <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 bg-card shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Users className="size-6 text-primary" />
                </div>
                <CardTitle>Trainer onboarding</CardTitle>
                <CardDescription>
                  Share your expertise with the next generation. Join our faculty at NowRise Institute.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href="#apply"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  Apply as trainer <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Work Culture Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="relative flex items-center justify-center">
              <div className="relative size-96 rounded-2xl bg-secondary/30 shadow-xl">
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <img
                    src="/placeholder.svg?height=400&width=400"
                    alt="Work culture"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Work Culture</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                At Vriddhion & Udaanex, we don't just offer jobs; we offer pathways to mastery. Our environment is
                designed to challenge you, support you, and help you realize your full potential.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary">
                    <Lightbulb className="size-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">Learning-focused</h3>
                    <p className="text-sm text-muted-foreground">
                      Continuous education is at our core. We provide access to courses, workshops, and mentorship
                      programs to keep your skills sharp.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary">
                    <Shield className="size-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">Real responsibility</h3>
                    <p className="text-sm text-muted-foreground">
                      We trust our team. From day one, you'll own your projects and see the direct impact of your work
                      on our clients and students.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary">
                    <TrendingUp className="size-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">Growth-oriented</h3>
                    <p className="text-sm text-muted-foreground">
                      Meritocracy drives us. We create clear paths for advancement and reward initiative, innovation,
                      and hard work.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="apply" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10">
            <Briefcase className="size-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to shape the future?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            If you are passionate about technology, education, and growth, we want to hear from you. Explore our open
            roles or send us a general application.
          </p>
          <div className="mt-8">
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Apply Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
