import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Briefcase, UserCheck } from "lucide-react"
import Link from "next/link"

export default function TalentPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Talent & Hiring Solutions</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Find the right talent to scale your business efficiently.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Users className="size-6 text-primary" />
                </div>
                <CardTitle>Interns & Graduates</CardTitle>
                <CardDescription>Fresh talent trained through NowRise Institute, ready to contribute.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Briefcase className="size-6 text-primary" />
                </div>
                <CardTitle>Experienced Professionals</CardTitle>
                <CardDescription>Skilled professionals for full-time or project-based engagements.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <UserCheck className="size-6 text-primary" />
                </div>
                <CardTitle>Trainers & Consultants</CardTitle>
                <CardDescription>Subject matter experts to train your teams or advise on strategy.</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Hire Talent
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
