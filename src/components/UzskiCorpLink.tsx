'use client'

import { Fragment, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

export const UZSKI_CORP_URL = 'https://uzskicorp.agency'
export const UZSKI_CORP_PREVIEW =
  'https://pub-c6a134c8e1fd4881a475bf80bc0717ba.r2.dev/uzski-corp-landing-2026-10.png'

const PHRASE = 'Uzski Corp'
const GAP = 10
const MARGIN = 12
const MAX_WIDTH = 360
const ASPECT = 1600 / 2560 // source image is 2560 x 1600

type Placement = { left: number; top: number; width: number; above: boolean }

/**
 * "Uzski Corp" rendered as an underlined link to https://uzskicorp.agency
 * (new tab) with a hover / keyboard-focus preview of the Uzski Corp landing page.
 *
 * The preview is portalled to <body> and positioned with `fixed`, so ancestor
 * transforms (Reveal) and overflow never clip it, and it never shifts layout.
 */
export function UzskiCorpLink({ children = PHRASE }: { children?: React.ReactNode }) {
  const anchorRef = useRef<HTMLAnchorElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [placement, setPlacement] = useState<Placement | null>(null)
  const reduceMotion = useReducedMotion()
  const previewId = useId()

  useEffect(() => setMounted(true), [])

  const clearClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }
  const show = () => {
    clearClose()
    setOpen(true)
  }
  const hideSoon = () => {
    clearClose()
    closeTimer.current = setTimeout(() => setOpen(false), 120)
  }

  const measure = useCallback(() => {
    const anchor = anchorRef.current
    if (!anchor) return
    const r = anchor.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const width = Math.min(MAX_WIDTH, vw - MARGIN * 2)
    const height = width * ASPECT + 2 // + border

    let left = r.left + r.width / 2 - width / 2
    left = Math.max(MARGIN, Math.min(left, vw - width - MARGIN))

    const spaceBelow = vh - r.bottom - GAP - MARGIN
    const spaceAbove = r.top - GAP - MARGIN
    const above = spaceBelow < height && spaceAbove > spaceBelow
    let top = above ? r.top - GAP - height : r.bottom + GAP
    top = Math.max(MARGIN, Math.min(top, vh - height - MARGIN))

    setPlacement({ left, top, width, above })
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    measure()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('scroll', measure, true)
    window.addEventListener('resize', measure)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', measure, true)
      window.removeEventListener('resize', measure)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, measure])

  useEffect(() => () => clearClose(), [])

  return (
    <>
      <a
        ref={anchorRef}
        href={UZSKI_CORP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby={open ? previewId : undefined}
        onMouseEnter={show}
        onMouseLeave={hideSoon}
        onFocus={(e) => {
          if (e.currentTarget.matches(':focus-visible')) show()
        }}
        onBlur={() => setOpen(false)}
        className="cursor-pointer whitespace-nowrap font-[inherit] text-black/85 underline decoration-black/30 underline-offset-[3px] transition-[color,text-decoration-color] duration-200 pointer-fine:hover:text-black pointer-fine:hover:decoration-black/70 focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:text-white/90 dark:decoration-white/35 dark:pointer-fine:hover:text-white dark:pointer-fine:hover:decoration-white/80"
      >
        {children}
      </a>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && placement && (
              <motion.div
                ref={cardRef}
                id={previewId}
                role="tooltip"
                aria-label="Preview of the Uzski Corp landing page"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: placement.above ? 4 : -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: placement.above ? 4 : -4, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={show}
                onMouseLeave={hideSoon}
                className="fixed z-[9999] overflow-hidden rounded-lg border border-border bg-popover p-0 shadow-[0_12px_32px_rgba(0,0,0,0.10),0_2px_6px_rgba(0,0,0,0.04)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.55),0_2px_6px_rgba(0,0,0,0.3)]"
                style={{
                  left: placement.left,
                  top: placement.top,
                  width: placement.width,
                  transformOrigin: placement.above ? 'bottom center' : 'top center',
                }}
              >
                <Image
                  src={UZSKI_CORP_PREVIEW}
                  alt="Uzski Corp landing page"
                  width={2560}
                  height={1600}
                  sizes={`${MAX_WIDTH}px`}
                  className="block h-auto w-full"
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  )
}

/**
 * Renders a plain string, turning every "Uzski Corp" into <UzskiCorpLink />.
 * Lets DATA.summary stay a plain string, so new copy drops in unchanged.
 */
export function withUzskiCorpLink(text: string): React.ReactNode {
  const parts = text.split(PHRASE)
  if (parts.length === 1) return text
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <UzskiCorpLink />}
      {part}
    </Fragment>
  ))
}
