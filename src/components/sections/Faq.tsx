'use client'

import { useState } from 'react'
import {
  Accordion,
  Block,
  Button,
  Card,
  Icon,
  SectionIntro,
} from '@shohojdhara/atomix'
import type { PhosphorIconsType } from '@shohojdhara/atomix'

interface FaqItem {
  question: string
  answer: string
}

const PHONE_HREF = 'tel:09638600400'
const PHONE_LABEL = '09638-600400'

/**
 * Shown when the CMS does not have any FAQ items yet, so the section never
 * renders empty. Content mirrors the packages, coverage, and support details
 * used across the landing page.
 */
const FALLBACK_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which internet package is right for my home?',
    answer:
      'It depends on how many people and devices share the connection. 30–50 Mbps is ideal for everyday browsing and streaming, 60–100 Mbps suits work-from-home and HD streaming, and 150–200 Mbps is built for large families, gaming, and offices.',
  },
  {
    question: 'How much do the monthly packages cost?',
    answer:
      'Plans start at 525 Tk/month for 30 Mbps and go up to 2,100 Tk/month for 200 Mbps. Popular picks include 50 Mbps at 750 Tk, 80 Mbps at 1,050 Tk, and 100 Mbps at 1,260 Tk — with no hidden charges.',
  },
  {
    question: 'How quickly can I get a connection installed?',
    answer:
      'Most installations in our Dhaka service area are completed the same day or the next. Our team confirms your address, schedules a convenient time, and sets everything up before leaving.',
  },
  {
    question: 'Where is Planet 3 Communication available?',
    answer:
      'We serve major residential and commercial areas across Dhaka. Share your address when you call and our team will confirm fiber availability in your building right away.',
  },
  {
    question: 'What should I do if my connection drops?',
    answer:
      'Our support team is available 24/7. Call 09638-600400 and we will troubleshoot remotely, then dispatch a technician to your location if needed.',
  },
  {
    question: 'Can I upgrade to a faster plan later?',
    answer:
      'Absolutely. You can upgrade at any time and keep the same connection — just call our support line and the new speed will be activated without a fresh installation.',
  },
]

const SUPPORT_PERKS = [
  { icon: 'Headset', label: '24/7 customer support' },
  { icon: 'Lightning', label: 'Same-day installation' },
  { icon: 'ShieldCheck', label: 'No hidden charges' },
] as const

function getFaqItems(items: FaqItem[]): FaqItem[] {
  const cmsItems = Array.isArray(items)
    ? items.filter(
        (item) =>
          typeof item?.question === 'string' &&
          item.question.trim().length > 0 &&
          typeof item?.answer === 'string' &&
          item.answer.trim().length > 0
      )
    : []

  return cmsItems.length > 0 ? cmsItems : FALLBACK_FAQ_ITEMS
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  const faqItems = getFaqItems(items)
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Block id="faq" spacing="lg" className="faq-section">
      <div className="faq-layout">
        <div className="faq-intro">
          <SectionIntro
            title="Frequently Asked Questions"
            label="Got questions? We have answers."
            text="Everything you need to know about our packages, installation, coverage, and support — all in one place."
            alignment="left"
            className="faq-intro__heading"
          />
        </div>

        <div className="faq-list u-flex u-flex-column u-gap-3">
          {faqItems.map((item, index) => {
            const itemNumber = String(index + 1).padStart(2, '0')

            return (
              <Accordion
                key={`${item.question}-${index}`}
                title=""
                className="faq-accordion"
                isOpen={openIndex === index}
                onOpenChange={(open) => setOpenIndex(open ? index : -1)}
              >
                <Accordion.Header
                  icon={<Icon name="Plus" size="sm" weight="bold" />}
                  iconPosition="right"
                  title={
                    <span className="faq-accordion__heading">
                      <span className="faq-accordion__index" aria-hidden="true">
                        {itemNumber}
                      </span>
                      <span className="faq-accordion__question">{item.question}</span>
                    </span>
                  }
                />
                <Accordion.Body>
                  <p className="faq-accordion__answer">{item.answer}</p>
                </Accordion.Body>
              </Accordion>
            )
          })}
        </div>

        <Card className="faq-support u-overflow-hidden" aria-label="Contact customer support">
          <div className="faq-support__body u-flex u-flex-column u-gap-4">
            <div className="u-flex u-items-center u-gap-3">
              <span className="faq-support__icon u-inline-flex u-items-center u-justify-center">
                <Icon name="Headset" size="md" weight="duotone" />
              </span>
              <div>
                <p className="faq-support__eyebrow u-text-xs u-font-bold u-uppercase">
                  Still have questions?
                </p>
                <h3 className="faq-support__title u-m-0">Talk to a real person.</h3>
              </div>
            </div>

            <p className="faq-support__text u-text-sm">
              Our team is available around the clock to help you pick a plan, check
              coverage, or fix a connection issue.
            </p>

            <ul className="faq-support__perks u-flex u-flex-column u-gap-2">
              {SUPPORT_PERKS.map((perk) => (
                <li
                  key={perk.label}
                  className="faq-support__perk u-flex u-items-center u-gap-2 u-text-sm"
                >
                  <Icon
                    name={perk.icon as PhosphorIconsType}
                    size="sm"
                    weight="fill"
                  />
                  {perk.label}
                </li>
              ))}
            </ul>

            <Button
              as="a"
              href={PHONE_HREF}
              variant="secondary"
              rounded
              fullWidth
              iconName="PhoneCall"
              className="faq-support__cta u-mt-1"
              aria-label={`Call Planet 3 Communication support at ${PHONE_LABEL}`}
            >
              Call {PHONE_LABEL}
            </Button>
          </div>
        </Card>
      </div>
    </Block>
  )
}
