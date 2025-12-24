import Link from "next/link"
import { Package } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded bg-background text-foreground">
                <Package className="size-5" />
              </div>
              <span className="text-lg font-semibold">Vriddhion & Udaanex</span>
            </div>
            <p className="mt-4 text-sm text-background/80">© 2023 Vriddhion & Udaanex. All rights reserved.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Company</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link href="/what-we-do" className="hover:text-background">
                  What We Do
                </Link>
              </li>
              <li>
                <Link href="/nowrise" className="hover:text-background">
                  NowRise Institute
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-background">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Services</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link href="/talent" className="hover:text-background">
                  Talent & Hiring
                </Link>
              </li>
              <li>
                <Link href="/ai-growth" className="hover:text-background">
                  AI & Growth
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-background">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Connect</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <a href="#" className="hover:text-background">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
