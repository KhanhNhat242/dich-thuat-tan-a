'use client'

import { Collapse } from 'antd'
import { Icon } from '@/components/ui/Icons'
import { nb } from '@/lib/typography'

export function FaqList({ items }: { items: { id: string; question: string; answer: string }[] }) {
  return (
    <Collapse
      accordion
      ghost
      className="faq"
      defaultActiveKey={items[0].id}
      expandIconPlacement="end"
      expandIcon={({ isActive }) => (
        <span className="faq-mark grid size-8 place-items-center rounded-full bg-cta text-white">
          <Icon name={isActive ? 'minus' : 'plus'} className="size-5" />
        </span>
      )}
      items={items.map((item) => ({
        key: item.id,
        forceRender: true,
        label: <span className="block text-lg font-semibold text-navy">{nb(item.question)}</span>,
        children: <p className="max-w-[40rem] text-muted">{nb(item.answer)}</p>,
      }))}
    />
  )
}
