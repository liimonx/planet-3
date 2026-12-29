'use client'

import { Container, SectionIntro } from '@shohojdhara/atomix'

interface FaqItem {
  question: string
  answer: string
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section id="faq" className="py-20 bg-gray-50">
      <Container>
        <SectionIntro
          title="Frequently Asked Questions"
          label="Got questions? We have answers."
          alignment="center"
        />
        <div className="mt-12 max-w-3xl mx-auto space-y-2">
          {items.map((item) => (
            <details key={item.question} className="group border rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between p-4 cursor-pointer font-medium list-none">
                {item.question}
                <span className="ml-4 transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="px-4 pb-4 text-sm text-gray-600">{item.answer}</div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
