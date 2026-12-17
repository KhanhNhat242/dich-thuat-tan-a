import type { Locale } from '@/lib/i18n'
import { en } from './en'
import type { Content } from './types'
import { vi } from './vi'

export const content: Record<Locale, Content> = { vi, en }
export type { Content }
