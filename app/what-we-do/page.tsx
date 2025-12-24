import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Users, Rocket } from "lucide-react"

export default function WhatWeDoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">What We Do</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We bridge the gap between learning and earning through integrated solutions.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <GraduationCap className="size-6 text-primary" />
                </div>
                <CardTitle>Education & Skill Development</CardTitle>
                <CardDescription>
                  Training, apprenticeships, and placement support through NowRise Institute.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Users className="size-6 text-primary" />
                </div>
                <CardTitle>Talent & Resource Solutions</CardTitle>
                <CardDescription>
                  Interns, freelancers, trainers, and resource outsourcing for businesses.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Rocket className="size-6 text-primary" />
                </div>
                <CardTitle>AI, Consulting & Growth</CardTitle>
                <CardDescription>
                  AI marketing, automation, and business consulting to drive transformation.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
