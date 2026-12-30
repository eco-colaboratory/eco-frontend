'use client'

import type { ReactNode } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { Check, X } from 'lucide-react'
import { CHAM_BLOOM_CONTENT } from '@/lib/content/cham-bloom-landing'
import { cn } from '@/lib/utils'

const { about, benefits, benefitsNote, contact, coreIdea, fundUsage, mission, partners, roadmap, sponsorshipCategories, tiers, valueProp, vision } =
  CHAM_BLOOM_CONTENT

const OTHER_WAYS = sponsorshipCategories.filter(({ title }) => !title.startsWith('Nhà tài trợ'))

type InfoDialogProps = { label: string; title: string; wide?: boolean; children: ReactNode }

function InfoDialog({ label, title, wide, children }: InfoDialogProps) {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger className="btn-game">{label}</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-ink/70" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className={cn(
            'on-white animate-fade-up fixed inset-0 z-[70] m-auto flex h-fit max-h-[90svh] w-[min(94vw,820px)] flex-col overflow-hidden rounded-3xl bg-white text-ink outline-none',
            wide && 'w-[min(94vw,1080px)]',
          )}
        >
          <div className="flex items-center justify-between gap-4 border-b-2 border-line px-5 py-4 sm:px-7">
            <DialogPrimitive.Title className="font-display text-2xl leading-tight sm:text-3xl">
              {title}
            </DialogPrimitive.Title>
            <DialogPrimitive.Close className="btn-game btn-paper btn-sm" aria-label="Đóng">
              <X aria-hidden />
            </DialogPrimitive.Close>
          </div>
          <div className="overflow-y-auto overscroll-contain px-5 pb-8 pt-5 sm:px-7">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

function Heading({ children }: { children: ReactNode }) {
  return <h3 className="mb-3 mt-8 font-display text-xl leading-tight sm:text-2xl">{children}</h3>
}

function Facts({ items }: { items: { title: string; description: string }[] }) {
  return (
    <dl className="grid gap-x-9 gap-y-5 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title}>
          <dt className="font-bold">{item.title}</dt>
          <dd className="mt-0.5">{item.description}</dd>
        </div>
      ))}
    </dl>
  )
}

export function AboutDialog() {
  return (
    <InfoDialog label="Tầm nhìn, sứ mệnh" title={about.title}>
      <p className="text-lg">{about.intro}</p>
      <Heading>{coreIdea}</Heading>
      <Facts items={about.cards} />
      <div className="mt-2 grid gap-x-9 sm:grid-cols-2">
        {[vision, mission].map((item) => (
          <div key={item.title}>
            <Heading>{item.title}</Heading>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
      <Heading>Đồng hành</Heading>
      <p>{partners.join(', ')}</p>
    </InfoDialog>
  )
}

export function RoadmapDialog() {
  return (
    <InfoDialog label="Xem kỹ từng chặng" title={roadmap.title}>
      <ol className="grid gap-6">
        {roadmap.items.map((item) => (
          <li key={item.month} className="grid gap-x-6 gap-y-1 sm:grid-cols-[7rem_1fr]">
            <p className="font-display text-xl text-grass-deep">{item.month}</p>
            <div>
              <p className="font-bold">{item.title}</p>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </InfoDialog>
  )
}

type SponsorDialogProps = { tier: number; onTierChange: (tier: number) => void }

export function SponsorDialog({ tier, onTierChange }: SponsorDialogProps) {
  const current = tiers[tier]
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Đăng ký đồng hành CHẠM Flora, gói ${current.name}`,
  )}`

  return (
    <InfoDialog label="So sánh quyền lợi" title="Quyền lợi tài trợ" wide>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn gói tài trợ">
          {tiers.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={index === tier}
              onClick={() => onTierChange(index)}
              className={cn('btn-game btn-sm', index !== tier && 'btn-paper')}
            >
              {item.name}
            </button>
          ))}
        </div>
        <a href={mailto} className="link">
          Đăng ký gói {current.name}
        </a>
      </div>
      <p className="mt-4" aria-live="polite">
        <strong>{current.teaser}.</strong> {current.summary}
      </p>
      <BenefitsTable selected={tier} />
      <p className="mt-3 text-[0.95rem]">{benefitsNote}</p>

      <Heading>{valueProp.title}</Heading>
      <Facts items={valueProp.cards} />

      <Heading>Đồng hành theo cách khác</Heading>
      <Facts
        items={OTHER_WAYS.map((way) => ({
          title: `${way.title} (${way.contribution.toLowerCase()})`,
          description: way.description,
        }))}
      />

      <Heading>Quỹ tài trợ dùng vào đâu?</Heading>
      <ul className="grid list-disc gap-1.5 pl-5">
        {fundUsage.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </InfoDialog>
  )
}

function BenefitsTable({ selected }: { selected: number }) {
  return (
    <div
      role="region"
      aria-label="Bảng so sánh quyền lợi bốn gói"
      tabIndex={0}
      className="mt-5 max-h-[60svh] overflow-auto rounded-2xl border-2 border-line"
    >
      <table className="w-full min-w-[720px] border-separate border-spacing-0 text-[0.95rem]">
        <thead>
          <tr>
            <th scope="col" className="sticky top-0 z-10 w-[40%] border-b-2 border-line bg-white px-4 py-3 text-left">
              Quyền lợi
            </th>
            {benefits.tierNames.map((name, index) => (
              <th
                key={name}
                scope="col"
                className={cn(
                  'sticky top-0 z-10 border-b-2 border-line px-3 py-3',
                  index === selected ? 'bg-leaf text-white' : 'bg-white',
                )}
              >
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {benefits.rows.map((row) =>
            row.kind === 'section' ? (
              <tr key={row.label}>
                <th colSpan={benefits.tierNames.length + 1} scope="colgroup" className="bg-sky-soft px-4 py-2 text-left">
                  {row.label}
                </th>
              </tr>
            ) : (
              <tr key={row.label}>
                <th scope="row" className="border-b border-line px-4 py-2.5 text-left font-medium leading-snug">
                  {row.label}
                </th>
                {row.cells.map((cell, index) => (
                  <td
                    key={benefits.tierNames[index]}
                    className={cn('border-b border-line px-3 py-2.5 text-center', index === selected && 'bg-seed')}
                  >
                    {cell === '✓' ? (
                      <Check className="mx-auto size-5 stroke-[3.5] text-grass-deep" role="img" aria-label="Có" />
                    ) : cell === '-' ? (
                      <span className="text-ink-soft" role="img" aria-label="Không có">
                        –
                      </span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  )
}
