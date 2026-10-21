'use client'

import { GithubLogo, LinkedinLogo, XLogo } from '@phosphor-icons/react'
import { DATA } from '@/app/data/portfolioData'

export default function PortfolioOverview() {
  const socials = [
    { name: 'X', href: DATA.contact.social.X.url, icon: XLogo },
    { name: 'GitHub', href: DATA.contact.social.GitHub.url, icon: GithubLogo },
    { name: 'LinkedIn', href: DATA.contact.social.LinkedIn.url, icon: LinkedinLogo },
  ]

  return (
    <div className="mt-6 border-x border-border">
      <nav aria-label="Social links" className="border-y border-border p-4">
        <ul className="flex flex-wrap gap-2">
          {socials.map(({ name, href, icon: Icon }) => (
            <li key={name}>
              <a href={href} aria-label={name} title={name} target="_blank" rel="noopener noreferrer" className="flex size-8 items-center justify-center rounded-lg border border-border bg-background text-foreground/80 transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <Icon size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
