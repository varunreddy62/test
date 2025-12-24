import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, BookOpen, Award } from "lucide-react"
import Link from "next/link"

export default function NowRisePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">NowRise Institute</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Building industry-ready professionals through hands-on training and real-world projects.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <GraduationCap className="size-6 text-primary" />
                </div>
                <CardTitle>Foundational Training</CardTitle>
                <CardDescription>Core skills in business, technology, and communication.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <BookOpen className="size-6 text-primary" />
                </div>
                <CardTitle>Advanced Programs</CardTitle>
                <CardDescription>Specialized courses in AI, digital marketing, and consulting.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Award className="size-6 text-primary" />
                </div>
                <CardTitle>Placement Support</CardTitle>
                <CardDescription>Career guidance and job placement assistance for all graduates.</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Enroll Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
