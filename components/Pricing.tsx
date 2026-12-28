'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from './LanguageContext'
import type { Cenovnik } from '@/types/pricing'

// Hardkodirane cijene kao fallback
const DEFAULT: Required<Cenovnik> = {
  r1low: '75', r1high: '98',
  r2low: '64', r2high: '74',
  r3low: '60', r3high: '70',
  r4low: '46', r4high: '56',
  r5low: '54', r5high: '66',
}

const SEA_VIEW = {
  nameSr: 'Veliki balkon, direktan pogled na more',
  nameEn: 'Big balcony with direct sea view',
  nameRu: 'Большой балкон, прямой вид на море',
  nameDe: 'Großer Balkon mit direktem Meerblick',
}
const SIDE_VIEW = {
  nameSr: 'Bočni balkon i bočni pogled na more',
  nameEn: 'Side balcony and side sea view',
  nameRu: 'Боковой балкон и боковой вид на море',
  nameDe: 'Seitlicher Balkon und seitlicher Meerblick',
}
const NO_BALCONY = {
  nameSr: 'Bez balkona',
  nameEn: 'Without balcony',
  nameRu: 'Без балкона',
  nameDe: 'Ohne Balkon',
}

const ROWS = [
  { key: 'r1', type: 'DBL',          ...SEA_VIEW,   highlight: true },
  { key: 'r2', type: 'DBL superior', ...SIDE_VIEW,  highlight: false },
  { key: 'r3', type: 'DBL standard', ...SIDE_VIEW,  highlight: false },
  { key: 'r4', type: 'DBL',          ...NO_BALCONY, highlight: false },
  { key: 'r5', type: '2+1',          ...NO_BALCONY, highlight: false },
]

const NAME_KEYS = { sr: 'nameSr', en: 'nameEn', ru: 'nameRu', de: 'nameDe' } as const
type RowType = typeof ROWS[0]
function getRowName(row: RowType, lang: string): string {
  const key = NAME_KEYS[lang as keyof typeof NAME_KEYS] ?? 'nameSr'
  return row[key]
}

export default function Pricing({ cenovnik }: { cenovnik?: Cenovnik | null }) {
  const { t, lang } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  // Sanity cene, ili fallback ako nisu unešene
  const prices: Required<Cenovnik> = { ...DEFAULT, ...cenovnik }

  return (
    <section id="pricing" className="section-padding bg-[var(--color-sea-900)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-[var(--color-sand-300)] text-sm font-semibold tracking-widest uppercase">
            Villa Mare Mar
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold mt-2">
            {t.pricing.title}
          </h2>
          <p className="text-white/60 mt-3 text-base">{t.pricing.subtitle}</p>
        </motion.div>

        {/* Tabela – desktop */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="hidden sm:block rounded-2xl overflow-hidden border border-white/10"
        >
          {/* Header tabele */}
          <div className="grid grid-cols-[1fr_2fr_1fr_1fr] bg-[var(--color-sea-800)] text-white/70 text-xs font-semibold uppercase tracking-widest">
            <div className="px-5 py-4 border-r border-white/10"></div>
            <div className="px-5 py-4 border-r border-white/10">{t.pricing.studioType}</div>
            <div className="px-5 py-4 border-r border-white/10 text-center leading-snug">{t.pricing.seasonLow}</div>
            <div className="px-5 py-4 text-center leading-snug">{t.pricing.seasonHigh}</div>
          </div>

          {ROWS.map((row, i) => {
            const low  = prices[`${row.key}low`  as keyof Cenovnik] ?? ''
            const high = prices[`${row.key}high` as keyof Cenovnik] ?? ''
            return (
              <motion.div
                key={row.key}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
                className={`grid grid-cols-[1fr_2fr_1fr_1fr] border-t border-white/10 ${i % 2 === 0 ? 'bg-white/5' : ''}`}
              >
                <div className="px-5 py-4 border-r border-white/10 flex flex-col justify-center">
                  <span className="text-white font-semibold text-sm">{row.type}</span>
                </div>
                <div className="px-5 py-4 border-r border-white/10 flex flex-col justify-center gap-0.5">
                  <span className="text-white font-semibold text-sm leading-snug">{getRowName(row, lang)}</span>
                </div>
                <div className="px-5 py-4 border-r border-white/10 flex items-center justify-center">
                  <span className={`text-xl font-bold ${row.highlight ? 'text-[var(--color-sand-300)]' : 'text-white'}`}>{low}</span>
                </div>
                <div className="px-5 py-4 flex items-center justify-center">
                  <span className={`text-xl font-bold ${row.highlight ? 'text-[var(--color-coral-500)]' : 'text-white'}`}>{high}</span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Kartice – mobilni */}
        <div className="sm:hidden flex flex-col gap-3">
          {ROWS.map((row, i) => {
            const low  = prices[`${row.key}low`  as keyof Cenovnik] ?? ''
            const high = prices[`${row.key}high` as keyof Cenovnik] ?? ''
            return (
              <motion.div
                key={row.key}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.07 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-4"
              >
                <div className="flex flex-col gap-2 mb-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-white font-semibold text-sm leading-snug">{getRowName(row, lang)}</p>
                    <div className="shrink-0 bg-[var(--color-sea-800)] rounded-lg px-3 py-1 text-center">
                      <span className="text-white/80 text-xs font-semibold">{row.type}</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[var(--color-sea-800)]/60 rounded-xl px-3 py-2 text-center">
                    <p className="text-white/50 text-xs mb-1">{t.pricing.seasonLow}</p>
                    <p className={`text-lg font-bold ${row.highlight ? 'text-[var(--color-sand-300)]' : 'text-white'}`}>{low} €</p>
                  </div>
                  <div className="bg-[var(--color-sea-800)]/60 rounded-xl px-3 py-2 text-center">
                    <p className="text-white/50 text-xs mb-1">{t.pricing.seasonHigh}</p>
                    <p className={`text-lg font-bold ${row.highlight ? 'text-[var(--color-coral-500)]' : 'text-white'}`}>{high} €</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Napomene */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-8 flex flex-col gap-5"
        >
          <p className="text-white/50 text-sm">{t.pricing.childrenNote}</p>
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5">
            <p className="text-[var(--color-sand-300)] font-semibold text-sm uppercase tracking-wide mb-3">
              {t.pricing.extraBedTitle}
            </p>
            <div className="flex flex-col gap-2">
              <span className="text-white/80 text-sm">{t.pricing.extraBedSuperior}</span>
              <span className="text-white/80 text-sm">{t.pricing.extraBedSeaView}</span>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5">
            <p className="text-[var(--color-sand-300)] font-semibold text-sm uppercase tracking-wide mb-3">
              {t.pricing.taxTitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
              <span className="text-white/80 text-sm">{t.pricing.taxAdult}</span>
              <span className="text-white/80 text-sm">{t.pricing.taxChild}</span>
              <span className="text-white/80 text-sm font-semibold">{t.pricing.taxChildFree}</span>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5">
            <p className="text-[var(--color-sand-300)] font-semibold text-sm uppercase tracking-wide mb-3">
              {t.pricing.includedTitle}
            </p>
            <p className="text-white/80 text-sm leading-relaxed">{t.pricing.includedText}</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5">
            <p className="text-[var(--color-sand-300)] font-semibold text-sm uppercase tracking-wide mb-3">
              {t.info.title}
            </p>
            <ul className="flex flex-col gap-2 list-disc pl-4 text-white/80 text-sm leading-relaxed">
              <li>{t.info.checkIn}</li>
              <li>{t.info.checkOut}</li>
              <li>{t.info.earlyCheckin}</li>
              <li>{t.info.lateCheckout}. {t.info.lateCheckoutFull}</li>
              <li>{t.info.linen}</li>
              <li>{t.info.parking}</li>
            </ul>
          </div>
          <div className="text-center flex flex-col gap-1 pt-3">
            <p className="font-serif text-xl text-white italic">{t.info.welcome}</p>
            <a href="mailto:villa.maremar@gmail.com" className="text-[var(--color-sand-300)] text-sm hover:underline">
              villa.maremar@gmail.com
            </a>
            <p className="text-white/50 text-sm">Villa Mare Mar · {t.location.address}</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
