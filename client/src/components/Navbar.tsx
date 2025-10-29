import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Home, List, DollarSign, LogIn, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1 -ml-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Home className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-accent font-bold text-xl">StudyStay</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Button variant="ghost" asChild data-testid="link-home">
              <Link href="/">Home</Link>
            </Button>
            <Button variant="ghost" asChild data-testid="link-browse">
              <Link href="/browse">Browse Listings</Link>
            </Button>
            <Button variant="ghost" asChild data-testid="link-pricing">
              <Link href="/pricing">Pricing</Link>
            </Button>
            <Button variant="ghost" asChild data-testid="link-about">
              <Link href="/about">About</Link>
            </Button>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" asChild data-testid="button-login">
              <Link href="/login">
                <LogIn className="w-4 h-4 mr-2" />
                Log In
              </Link>
            </Button>
            <Button variant="default" asChild data-testid="button-signup">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              <Button variant="ghost" asChild className="justify-start" data-testid="mobile-link-home">
                <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Link>
              </Button>
              <Button variant="ghost" asChild className="justify-start" data-testid="mobile-link-browse">
                <Link href="/browse" onClick={() => setMobileMenuOpen(false)}>
                  <List className="w-4 h-4 mr-2" />
                  Browse Listings
                </Link>
              </Button>
              <Button variant="ghost" asChild className="justify-start" data-testid="mobile-link-pricing">
                <Link href="/pricing" onClick={() => setMobileMenuOpen(false)}>
                  <DollarSign className="w-4 h-4 mr-2" />
                  Pricing
                </Link>
              </Button>
              <div className="pt-2 mt-2 border-t flex flex-col gap-2">
                <Button variant="ghost" asChild className="justify-start" data-testid="mobile-button-login">
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                    <LogIn className="w-4 h-4 mr-2" />
                    Log In
                  </Link>
                </Button>
                <Button variant="default" asChild data-testid="mobile-button-signup">
                  <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                    Sign Up
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
