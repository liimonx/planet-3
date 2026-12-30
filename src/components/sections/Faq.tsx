'use client'

import { Block, SectionIntro } from '@shohojdhara/atomix'

interface FaqItem {
  question: string
  answer: string
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <Block id="faq" spacing="lg">
      <SectionIntro
        title="Frequently Asked Questions"
        label="Got questions? We have answers."
        alignment="center"
      />
      <div className="u-mt-12 u-mx-auto u-flex u-flex-column u-gap-2" style={{ maxWidth: '48rem' }}>
        {items.map((item) => (
          <details key={item.question} className="faq-item u-border u-rounded-md u-overflow-hidden">
            <summary className="u-flex u-items-center u-justify-between u-p-4 u-cursor-pointer u-font-medium">
              {item.question}
              <span className="faq-chevron u-ms-4 u-transition-transform u-duration-150">▼</span>
            </summary>
            <div className="u-px-4 u-pb-4 u-text-sm u-text-tertiary-emphasis">{item.answer}</div>
          </details>
        ))}
      </div>
    </Block>
  )
}
