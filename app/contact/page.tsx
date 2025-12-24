"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Briefcase, GraduationCap, Handshake, Mail, MapPin } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    purpose: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Contact Us</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Let's talk careers, talent, or business growth. We are here to help you scale and succeed.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Card className="border-0 bg-secondary/30">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Briefcase className="size-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Business Enquiry</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Connect for enterprise AI solutions and growth strategies.
                </p>
              </CardHeader>
            </Card>

            <Card className="border-0 bg-secondary/30">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <GraduationCap className="size-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Training Enquiry</CardTitle>
                <p className="text-sm text-muted-foreground">Join our learning programs at NowRise Institute.</p>
              </CardHeader>
            </Card>

            <Card className="border-0 bg-secondary/30">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
                  <Handshake className="size-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Hiring / Partnership</CardTitle>
                <p className="text-sm text-muted-foreground">Collaborate on talent deployment and hiring needs.</p>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose</Label>
                  <Select
                    value={formData.purpose}
                    onValueChange={(value) => setFormData({ ...formData, purpose: value })}
                  >
                    <SelectTrigger id="purpose">
                      <SelectValue placeholder="Select enquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="business">Business Enquiry</SelectItem>
                      <SelectItem value="training">Training Enquiry</SelectItem>
                      <SelectItem value="hiring">Hiring / Partnership</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="How can we help you?"
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Company Info */}
          <Card className="mt-8 border-0 shadow-xl">
            <CardHeader>
              <CardTitle>Vriddhion & Udaanex</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">Tech Park Plaza, Sector 45</p>
                  <p className="text-sm text-muted-foreground">Gurugram, Haryana 122003, India</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">hello@vriddhion.com</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">© 2025 Vriddhion & Udaanex. All Rights Reserved.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
