'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import type { Category } from '@/payload-types'

interface HeaderProps {
  categories: Category[]
}

export function Header({ categories }: HeaderProps) {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container nav-content">
        {/* Logo */}
        <Link href="/" className="logo">
          NEWS<span className="gradient-text">BLOG</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <div className="nav-links-container">
            {/* Home Link */}
            <Link href="/" className={`nav-link glass-box ${pathname === '/' ? 'active-tab' : ''}`}>
              Home
            </Link>

            {/* Category Links */}
            {categories.slice(0, 5).map((category: Category) => {
              const categoryPath = `/category/${category.slug}`
              const isActive = pathname === categoryPath

              return (
                <Link
                  key={category.id}
                  href={categoryPath}
                  className={`nav-link glass-box ${isActive ? 'active-tab' : ''}`}
                >
                  {category.name}
                </Link>
              )
            })}

            {/* More Categories Dropdown (if more than 5) */}
            {categories.length > 5 && (
              <div className="dropdown">
                <button className="nav-link glass-box">More ▾</button>
                <div className="dropdown-content glass-box">
                  {categories.slice(5).map((category: Category) => {
                    const categoryPath = `/category/${category.slug}`
                    const isActive = pathname === categoryPath

                    return (
                      <Link
                        key={category.id}
                        href={categoryPath}
                        className={`dropdown-item ${isActive ? 'active' : ''}`}
                      >
                        {category.name}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Utility Icons */}
        <div className="nav-utilities">
          <Link href="/admin" className="glass-box nav-icon" title="Admin Panel">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-toggle glass-box"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <>
          <div className="mobile-menu-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="mobile-menu glass-box">
            <Link
              href="/"
              className={`mobile-menu-item ${pathname === '/' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              🏠 Home
            </Link>

            <div className="mobile-menu-divider" />

            {categories.map((category: Category) => {
              const categoryPath = `/category/${category.slug}`
              const isActive = pathname === categoryPath

              return (
                <Link
                  key={category.id}
                  href={categoryPath}
                  className={`mobile-menu-item ${isActive ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {category.name}
                </Link>
              )
            })}

            <div className="mobile-menu-divider" />

            <Link
              href="/admin"
              className="mobile-menu-item"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              🛠️ Admin Panel
            </Link>
          </div>
        </>
      )}
    </header>
  )
}
