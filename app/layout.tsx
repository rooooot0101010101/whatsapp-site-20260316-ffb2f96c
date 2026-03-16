```typescript
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

// Configure Poppins font with desired weights and subsets
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

// Define metadata for SEO
export const metadata: Metadata = {
  title: 'My Portfolio - Professional Web Developer',
  description: 'Showcasing expertise in modern web development with Next.js, TypeScript, and Tailwind CSS.',
  keywords: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Portfolio', 'Web Development', 'React', 'App Router'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  publisher: 'Your Name',
  openGraph: {
    title: 'My Portfolio',
    description: 'Professional Web Developer Portfolio',
    url: 'https://yourportfolio.com', // Replace with your actual URL
    siteName: 'My Portfolio',
    images: [
      {
        url: 'https://yourportfolio.com/og-image.jpg', // Replace with your actual OG image
        width: 1200,
        height: 630,
        alt: 'My Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'My Portfolio',
    description: 'Professional Web Developer Portfolio',
    creator: '@yourtwitterhandle', // Replace with your actual Twitter handle
    images: ['https://yourportfolio.com/twitter-image.jpg'], // Replace with your actual Twitter image
  },
};

// Define navigation links based on the UI plan
const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Services', href: '/services' },
  { name: 'Contact', href: '/contact' },
];

// Placeholder for Navbar component
// In a real application, this would be a separate client component
// with state for mobile menu toggle.
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg backdrop-blur-sm bg-opacity-90">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-secondary text-2xl font-bold hover:text-accent transition-colors duration-300">
          My Portfolio
        </Link>
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-on-background text-lg font-medium hover:text-accent transition-colors duration-300 relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </Link>
          ))}
        </div>
        {/* Mobile menu button (hamburger icon) - client-side implementation would be needed */}
        <div className="md:hidden">
          <button className="text-on-background focus:outline-none">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile menu dropdown - would be conditionally rendered with client-side state */}
      <div className="md:hidden hidden bg-primary">
        <div className="flex flex-col items-center py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-on-background text-lg font-medium hover:text-accent transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

// Placeholder for Footer component
function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-primary text-text-muted py-8 mt-16 border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          &copy; {currentYear} My Portfolio. All rights reserved.
        </p>
        <div className="flex justify-center space-x-6 mt-4">
          <Link href="#" className="text-text-muted hover:text-accent transition-colors duration-300">
            Privacy Policy
          </Link>
          <Link href="#" className="text-text-muted hover:text-accent transition-colors duration-300">
            Terms of Service
          </Link>
          {/* Social Media Links - Placeholder */}
          <Link href="#" aria-label="LinkedIn" className="text-text-muted hover:text-accent transition-colors duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {/* LinkedIn SVG Path */}
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.045c.473-.893 1.636-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.146 0-2.066-.926-2.066-2.072 0-1.146.92-2.066 2.066-2.066 1.152 0 2.066.92 2.066 2.066 0 1.146-.914 2.072-2.066 2.072zm1.784 13.019H3.55v-11.66h3.571v11.66zM22.227 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.456c.981 0 1.773-.773 1.773-1.729V1.729C24 .774 23.208 0 22.227 0z" />
            </svg>
          </Link>
          {/* Add more social icons as needed */}
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Apply dark theme class and font variable
    <html lang="en" className={`${poppins.variable} dark`}>
      <body className="bg-background text-on-background antialiased font-sans flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-[80px]"> {/* Adjust padding-top based on Navbar height */}
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
```