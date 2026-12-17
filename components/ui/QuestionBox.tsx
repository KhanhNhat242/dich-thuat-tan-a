'use client'

import { useRef, useState, type FormEvent } from 'react'
import { Icon } from '@/components/ui/Icons'
import type { Content } from '@/content'
import { site } from '@/data/site'
import { track } from '@/lib/pixel'
import { nb } from '@/lib/typography'

type Status = 'idle' | 'empty' | 'copied' | 'failed'

/** F-10. Chưa có nơi nhận câu hỏi nên chỉ sao chép và mở Zalo, không báo là đã gửi. */
export function QuestionBox({ t }: { t: Content['faq']['ask'] }) {
  const [status, setStatus] = useState<Status>('idle')
  const input = useRef<HTMLInputElement>(null)

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const question = input.current?.value.trim()
    if (!question) {
      setStatus('empty')
      input.current?.focus()
      return
    }
    try {
      await navigator.clipboard.writeText(`${t.messageTitle}: ${question}`)
      setStatus('copied')
      track('Contact')
      window.open(site.zalo, '_blank', 'noopener,noreferrer')
    } catch {
      setStatus('failed')
    }
  }

  const isError = status === 'empty' || status === 'failed'
  return (
    <form onSubmit={onSubmit} noValidate className="mt-7 w-full text-left">
      <label htmlFor="faq-question" className="font-semibold text-navy">
        {t.label}
      </label>
      <input
        ref={input}
        id="faq-question"
        type="text"
        maxLength={300}
        autoComplete="off"
        placeholder={t.placeholder}
        aria-invalid={status === 'empty'}
        aria-describedby="faq-question-status"
        onChange={() => setStatus('idle')}
        className="mt-2 h-13 w-full rounded-control border border-field bg-white px-4 text-ink placeholder:text-muted aria-invalid:border-error"
      />
      <p
        id="faq-question-status"
        role="status"
        className={`mt-2 flex min-h-6 gap-2 font-medium ${isError ? 'text-error' : 'text-ink'}`}
      >
        {status !== 'idle' && (
          <>
            <Icon name={isError ? 'alert' : 'check'} className="mt-0.5 size-5" />
            <span>
              {nb(t[status])}{' '}
              {status === 'failed' && (
                <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="text-cta underline">
                  Zalo
                </a>
              )}
            </span>
          </>
        )}
      </p>
      <button type="submit" className="btn btn-primary mx-auto mt-3 flex max-sm:w-full md:px-8">
        {t.send}
      </button>
    </form>
  )
}
