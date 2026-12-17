'use client'

import { Checkbox, Form, Input, Radio, Select } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icons'
import type { Content } from '@/content'
import { offices, type Office } from '@/data/offices'
import { site } from '@/data/site'
import { countries, purposes, UNSURE_TYPE, type CountryId, type PurposeId } from '@/data/visas'
import type { Locale } from '@/lib/i18n'
import { normalizePhone } from '@/lib/phone'
import { track } from '@/lib/pixel'
import { PREFILL_EVENT, type Prefill } from '@/lib/prefill'
import { nb } from '@/lib/typography'

type Values = {
  name: string
  phone: string
  country: CountryId
  visaType: string
  office?: Office['id']
  addons?: string[]
  note?: string
  consent: boolean
}

type FieldIssue = { name: keyof Values; message: string; fixed: boolean }

type CopyState = 'idle' | 'copied' | 'failed'

/** Thanh 3 bước. Bước cuối không bao giờ báo xong vì trang không biết người dùng đã gửi trên Zalo chưa. */
function Steps({ t, current }: { t: Content['form']; current: number }) {
  return (
    <ol aria-label={t.stepsLabel} className="mb-6 grid grid-cols-3 gap-2 lg:mb-8 lg:gap-3">
      {t.steps.map((step, index) => {
        const done = index < current
        const reached = index <= current
        return (
          <li
            key={step}
            aria-current={index === current ? 'step' : undefined}
            className={`border-t-4 pt-2.5 ${reached ? 'border-navy text-navy' : 'border-line text-muted'}`}
          >
            <span className="flex gap-2 text-[0.9375rem] leading-snug max-sm:flex-col max-sm:gap-1 sm:items-center">
              <span
                className={`grid size-6 shrink-0 place-items-center rounded-full border text-sm font-semibold ${
                  reached ? 'border-navy bg-navy text-white' : 'border-field'
                }`}
              >
                {done ? <Icon name="check" className="size-4" /> : index + 1}
              </span>
              <span className={index === current ? 'font-semibold' : ''}>{nb(step)}</span>
              {done && <span className="sr-only">({t.stepDone})</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

const typesOf = (country?: CountryId) => countries.find((item) => item.id === country)?.types ?? []

/** F-02. Demo chưa có nơi nhận lead: người dùng tự gửi bản tóm tắt qua Zalo. */
export function EnquiryForm({ locale, t }: { locale: Locale; t: Content['form'] }) {
  const [form] = Form.useForm<Values>()
  const country = Form.useWatch('country', form)
  const [pendingPurpose, setPendingPurpose] = useState<PurposeId | null>(null)
  const [summary, setSummary] = useState<[label: string, value: string][] | null>(null)
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const [prefilled, setPrefilled] = useState<string | null>(null)
  const [typeReset, setTypeReset] = useState(false)
  const [issues, setIssues] = useState<FieldIssue[]>([])
  const [failedSubmits, setFailedSubmits] = useState(0)
  const errorBox = useRef<HTMLDivElement>(null)
  const doneTitle = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const { country: nextCountry, visaType, purpose } = (event as CustomEvent<Prefill>).detail
      const target = nextCountry ?? (form.getFieldValue('country') as CountryId | undefined)
      setSummary(null)
      if (nextCountry) form.setFieldValue('country', nextCountry)
      const matched = visaType ?? typesOf(target).find((type) => purpose && type.purpose === purpose)?.id
      const current = form.getFieldValue('visaType') as string | undefined
      const keepsCurrent = current === UNSURE_TYPE || typesOf(target).some((type) => type.id === current)
      form.setFieldValue('visaType', matched ?? (keepsCurrent && !purpose ? current : undefined))
      setPendingPurpose(purpose && !matched ? purpose : null)
      setTypeReset(false)
      setIssues([])
      const selected = countries.find((item) => item.id === target)
      const type = selected?.types.find((item) => item.id === matched)
      setPrefilled(
        selected
          ? [selected.visaName[locale], type && (type.code ? `${type.name[locale]} (${type.code})` : type.name[locale])]
              .filter(Boolean)
              .join(', ')
          : null,
      )
    }
    window.addEventListener(PREFILL_EVENT, onPrefill)
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill)
  }, [form, locale])

  useEffect(() => {
    if (summary) doneTitle.current?.focus()
  }, [summary])

  useEffect(() => {
    if (failedSubmits) errorBox.current?.focus()
  }, [failedSubmits])

  const onCountryChange = (next: CountryId) => {
    const hadType = Boolean(form.getFieldValue('visaType'))
    const matched = typesOf(next).find((type) => pendingPurpose && type.purpose === pendingPurpose)
    form.setFieldValue('visaType', matched?.id)
    setPendingPurpose(null)
    setPrefilled(null)
    setTypeReset(hadType && !matched)
  }

  const readIssues = () =>
    form
      .getFieldsError()
      .filter((field) => field.errors.length > 0)
      .map((field) => ({ name: field.name[0] as keyof Values, message: field.errors[0], fixed: false }))

  const onFinish = (values: Values) => {
    const selected = countries.find((item) => item.id === values.country)
    const type = selected?.types.find((item) => item.id === values.visaType)
    const addons = t.addonOptions.filter((item) => values.addons?.includes(item.value)).map((item) => item.label)
    const rows: [string, string | undefined][] = [
      [t.name, values.name.trim()],
      [t.phone, normalizePhone(values.phone) ?? values.phone],
      [t.visaType, `${selected?.name[locale]}, ${type ? [type.name[locale], type.code && `(${type.code})`].filter(Boolean).join(' ') : t.unsure}`],
      [t.office, offices.find((item) => item.id === values.office)?.name[locale]],
      [t.addons, addons.join(', ')],
      [t.note, values.note?.trim()],
    ]
    setCopyState('idle')
    setIssues([])
    setSummary(rows.filter((row): row is [string, string] => Boolean(row[1])))
  }

  const copyAndOpen = async () => {
    if (!summary) return
    const message = [t.done.messageTitle, ...summary.map(([label, value]) => `${label}: ${value}`)].join('\n')
    const copying = navigator.clipboard?.writeText(message) ?? Promise.reject(new Error('clipboard unavailable'))
    try {
      await copying
      setCopyState('copied')
      track('Lead')
      window.open(site.zalo, '_blank', 'noopener,noreferrer')
    } catch {
      setCopyState('failed')
    }
  }

  const allFixed = issues.every((issue) => issue.fixed)

  const optional = (label: string) => (
    <span>
      {label} <span className="font-normal whitespace-nowrap text-muted">({t.optional})</span>
    </span>
  )

  return (
    <>
      <Steps t={t} current={summary ? (copyState === 'copied' ? 2 : 1) : 0} />
      {summary && (
        <div>
          <h3 ref={doneTitle} tabIndex={-1} className="text-2xl font-bold outline-none">
            {t.done.title}
          </h3>
          <p className="mt-2 max-w-[40rem] text-muted">{nb(t.done.text)}</p>
          <dl className="mt-6 rounded-card bg-surface px-5 py-2">
            {summary.map(([label, value]) => (
              <div key={label} className="grid gap-x-6 border-line py-3 not-last:border-b sm:grid-cols-[11rem_1fr]">
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold break-words whitespace-pre-line">{label === t.note ? value : nb(value)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={copyAndOpen} className="btn btn-primary max-sm:w-full">
              <Icon name={copyState === 'copied' ? 'check' : 'copy'} />
              {copyState === 'copied' ? t.done.copiedShort : t.done.send}
            </button>
            <button type="button" onClick={() => setSummary(null)} className="btn btn-outline max-sm:w-full">
              {t.done.edit}
            </button>
          </div>
          <p role="status" className="mt-4 min-h-6 font-medium">
            {copyState === 'copied' && nb(t.done.copied)}
            {copyState === 'failed' && (
              <>
                {nb(t.done.copyFailed)}{' '}
                <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="text-cta underline">
                  Zalo
                </a>
              </>
            )}
          </p>
        </div>
      )}

      <Form<Values>
        form={form}
        layout="vertical"
        size="large"
        requiredMark={false}
        onFinish={onFinish}
        onFinishFailed={() => {
          setIssues(readIssues())
          setFailedSubmits((count) => count + 1)
        }}
        onFieldsChange={() => {
          // Giữ nguyên số dòng: nếu khung co lại giữa lúc bấm, form dịch đi và cú bấm bị trượt
          if (issues.length === 0) return
          const current = readIssues()
          setIssues(issues.map((issue) => current.find((item) => item.name === issue.name) ?? { ...issue, fixed: true }))
        }}
        className={`enquiry ${summary ? 'hidden!' : ''}`}
      >
        {issues.length > 0 && (
          <div
            ref={errorBox}
            tabIndex={-1}
            role="group"
            aria-labelledby="enquiry-errors"
            className={`mb-6 scroll-mt-24 rounded-control border-2 p-4 ${allFixed ? 'border-navy' : 'border-error'}`}
          >
            <p id="enquiry-errors" className={`flex items-center gap-2 font-semibold ${allFixed ? 'text-navy' : 'text-error'}`}>
              <Icon name={allFixed ? 'check' : 'alert'} className="size-6" />
              {allFixed ? t.errorsFixed : t.errorTitle}
            </p>
            <ul className="mt-1">
              {issues.map((issue) => (
                <li key={issue.name}>
                  <button
                    type="button"
                    onClick={() => form.scrollToField(issue.name, { behavior: 'smooth', block: 'center', focus: true })}
                    className={`flex min-h-11 cursor-pointer items-center gap-2 text-left underline-offset-4 ${
                      issue.fixed ? 'text-muted line-through' : 'text-ink underline hover:text-error'
                    }`}
                  >
                    {issue.fixed && <Icon name="check" className="size-5 text-navy" />}
                    {nb(issue.message)}
                    {issue.fixed && <span className="sr-only">({t.stepDone})</span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div role="status">
          {prefilled && (
            <p className="mb-6 flex gap-3 rounded-control bg-tint p-4 font-medium">
              <Icon name="check" className="mt-0.5 size-5 text-cta" />
              <span>{nb(t.prefilled.replace('{value}', prefilled))}</span>
            </p>
          )}
        </div>

        <div className="grid gap-x-6 md:grid-cols-2">
          <Form.Item name="name" label={t.name} rules={[{ required: true, whitespace: true, message: nb(t.errors.name) }]}>
            <Input autoComplete="name" maxLength={80} placeholder={t.namePlaceholder} />
          </Form.Item>
          <Form.Item
            name="phone"
            label={t.phone}
            validateTrigger="onBlur"
            rules={[
              { required: true, whitespace: true, message: nb(t.errors.phone) },
              {
                validator: (_, value?: string) =>
                  !value?.trim() || normalizePhone(value) ? Promise.resolve() : Promise.reject(new Error(nb(t.errors.phoneInvalid))),
              },
            ]}
          >
            <Input type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder={t.phonePlaceholder} />
          </Form.Item>
        </div>

        <Form.Item
          name="country"
          label={t.country}
          rules={[{ required: true, message: nb(t.errors.country) }]}
          extra={
            pendingPurpose &&
            nb(
              t.purposeHint.replace(
                '{purpose}',
                purposes.find((item) => item.id === pendingPurpose)?.name[locale].toLowerCase() ?? '',
              ),
            )
          }
        >
          <Radio.Group
            block
            optionType="button"
            buttonStyle="solid"
            onChange={(event) => onCountryChange(event.target.value as CountryId)}
            options={countries.map((item) => ({
              value: item.id,
              label: (
                <span className="inline-flex items-center gap-2">
                  {country === item.id && <Icon name="check" />}
                  {nb(item.name[locale])}
                </span>
              ),
            }))}
          />
        </Form.Item>

        <div className="grid gap-x-6 md:grid-cols-2">
          <Form.Item
            name="visaType"
            label={t.visaType}
            rules={[{ required: true, message: nb(t.errors.visaType) }]}
            extra={typeReset && <span role="status">{nb(t.typeReset)}</span>}
          >
            <Select
              onChange={() => {
                setTypeReset(false)
                setPrefilled(null)
              }}
              disabled={!country}
              placeholder={country ? t.visaTypePlaceholder : t.visaTypeDisabled}
              options={[
                ...typesOf(country).map((type) => ({
                  value: type.id,
                  label: type.code ? `${type.name[locale]} (${type.code})` : type.name[locale],
                })),
                { value: UNSURE_TYPE, label: t.unsure },
              ]}
            />
          </Form.Item>
          <Form.Item name="office" label={optional(t.office)}>
            <Select
              allowClear
              placeholder={t.officePlaceholder}
              options={offices.map((item) => ({ value: item.id, label: item.name[locale] }))}
            />
          </Form.Item>
        </div>

        <Form.Item name="addons" label={optional(t.addons)}>
          <Checkbox.Group options={t.addonOptions} />
        </Form.Item>
        <Form.Item name="note" label={optional(t.note)}>
          <Input.TextArea rows={2} maxLength={500} placeholder={t.notePlaceholder} />
        </Form.Item>
        <Form.Item
          name="consent"
          valuePropName="checked"
          rules={[
            {
              validator: (_, value?: boolean) =>
                value ? Promise.resolve() : Promise.reject(new Error(nb(t.errors.consent))),
            },
          ]}
        >
          <Checkbox>{nb(t.consent)}</Checkbox>
        </Form.Item>

        <button type="submit" className="btn btn-primary w-full text-lg">
          {t.submit}
        </button>
      </Form>
    </>
  )
}
