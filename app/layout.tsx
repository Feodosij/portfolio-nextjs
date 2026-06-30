import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Download, Mail, Code2 } from "lucide-react";
import DigitalTwinChat from "./components/DigitalTwinChat";

// LinkedIn icon not available in this lucide-react version — using inline SVG
const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export const metadata: Metadata = {
  title: "Feodosii Shapovalov | Front End Developer",
  description: "Professional portfolio of Feodosii Shapovalov, Front End Developer specializing in modern web interfaces, WordPress, and interactive user experiences.",
  keywords: ["Front End Developer", "Web Developer", "WordPress Developer", "React Developer", "JavaScript", "HTML", "PHP", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* Glow Orbs in Background */}
        <div className="glow-orb glow-orb-1" />
        <div className="glow-orb glow-orb-2" />

        {/* Global Header */}
        <header>
          <div className="container nav-container">
            <Link href="#" className="logo">
              <Code2 size={24} color="#00f2fe" style={{ filter: 'drop-shadow(0 0 8px rgba(0,242,254,0.5))' }} />
              <span>Feodosii<span className="gradient-text">.S</span></span>
            </Link>

            <ul className="nav-links">
              <li><Link href="#about">About</Link></li>
              <li><Link href="#experience">Experience</Link></li>
              <li><Link href="#projects">Portfolio</Link></li>
              <li><Link href="#contact">Contact</Link></li>
              <li>
                <a 
                  href="/Profile.pdf" 
                  download="Feodosii_Shapovalov_CV.pdf"
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                >
                  <Download size={14} />
                  <span>Resume</span>
                </a>
              </li>
            </ul>

            {/* Mobile menu indicator placeholder */}
            <div style={{ display: 'none' }}>Mobile Menu</div>
          </div>
        </header>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer style={{
          borderTop: '1px solid var(--border-color)',
          padding: '4rem 0',
          background: 'rgba(8, 9, 12, 0.9)',
          position: 'relative',
          zIndex: 10
        }}>
          <div className="container" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem',
            textAlign: 'center'
          }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a 
                href="https://www.linkedin.com/in/feodosii-shapovalov-frontend" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  color: 'var(--text-secondary)',
                  transition: 'color 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none'
                }}
              >
                <LinkedinIcon size={20} />
              </a>
              <a 
                href="mailto:feodosiyshapovalov@gmail.com"
                style={{
                  color: 'var(--text-secondary)',
                  transition: 'color 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none'
                }}
              >
                <Mail size={20} />
              </a>
            </div>
            
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              &copy; {new Date().getFullYear()} Feodosii Shapovalov. All rights reserved.
              <br />
              <span style={{ fontSize: '0.8rem' }}>Crafted with Next.js &amp; Vanilla CSS.</span>
            </p>
          </div>
        </footer>

        <DigitalTwinChat />
      </body>
    </html>
  );
}
