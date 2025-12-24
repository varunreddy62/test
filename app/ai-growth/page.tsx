import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Rocket, TrendingUp, Zap } from "lucide-react"
import Link from "next/link"

export default function AIGrowthPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">AI & Growth</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              AI-driven strategies to transform your business and accelerate growth.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Rocket className="size-6 text-primary" />
                </div>
                <CardTitle>AI Marketing</CardTitle>
                <CardDescription>Leverage AI to optimize campaigns and reach your target audience.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Zap className="size-6 text-primary" />
                </div>
                <CardTitle>Process Automation</CardTitle>
                <CardDescription>Streamline operations with intelligent automation solutions.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <TrendingUp className="size-6 text-primary" />
                </div>
                <CardTitle>Business Consulting</CardTitle>
                <CardDescription>Strategic guidance to scale your business in the digital age.</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Book Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
