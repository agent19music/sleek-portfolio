'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, CaretDown } from '@phosphor-icons/react'
import { DATA } from '@/app/data/portfolioData'

interface ExperienceItem {
  company: string;
  title: string;
  start: string;
  end: string;
  location: string;
  description: string;
  href?: string;
  logoUrl?: string;
}

export default function ExperienceContent() {
  const experiences: ExperienceItem[] = DATA.work.map((item) => ({
    company: item.company,
    title: item.title,
    start: item.start,
    end: item.end,
    location: item.location,
    description: item.description,
    href: item.href,
    logoUrl: item.logoUrl,
  }))

  return (
    <div className="space-y-4 pb-4 text-black/70 dark:text-white/70">
      {experiences.map((exp) => (
        <details
          key={exp.company}
          className="group rounded-xl border border-neutral-200/70 transition-[background-color,border-color] duration-200 dark:border-neutral-800 open:bg-neutral-50/60 dark:open:bg-neutral-900/30"
        >
          <summary className="flex cursor-pointer list-none items-start gap-3 p-4 outline-none transition-colors duration-150 hover:bg-neutral-50/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FEE] dark:hover:bg-neutral-900/50 sm:gap-4 sm:p-5 [&::-webkit-details-marker]:hidden">
            <div className="mt-1 h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800 sm:h-12 sm:w-12">
              {exp.logoUrl ? (
                <Image
                  src={exp.logoUrl}
                  alt={exp.company}
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm font-medium text-black dark:text-white">
                  {exp.company.charAt(0)}
                </div>
              )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-black dark:text-white sm:text-base">{exp.title}</p>
                <p className="mt-0.5 text-xs font-medium text-black/70 dark:text-white/70 sm:text-sm">{exp.company}</p>
              </div>

              <div className="text-left text-xs text-neutral-600 dark:text-neutral-400 sm:text-sm lg:min-w-[180px] lg:text-right">
                <p>{exp.start} - {exp.end}</p>
                <p className="mt-1">{exp.location}</p>
              </div>
            </div>

            <CaretDown
              size={18}
              weight="bold"
              aria-hidden="true"
              className="mt-1 shrink-0 text-black/45 transition-transform duration-200 group-open:rotate-180 dark:text-white/45"
            />
          </summary>

          <div className="mx-4 mb-4 border-t border-neutral-200/70 pt-4 sm:mx-5 sm:mb-5 dark:border-neutral-800">
            <p className="text-sm leading-relaxed text-black/70 dark:text-white/70">{exp.description}</p>
            {exp.href ? (
              <Link
                href={exp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-black/60 transition-colors hover:text-[#006FEE] dark:text-white/60 sm:text-sm"
              >
                Visit {exp.company}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  )
}
