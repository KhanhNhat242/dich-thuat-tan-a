'use client'

import { AntdRegistry } from '@ant-design/nextjs-registry'
import { ConfigProvider } from 'antd'
import enUS from 'antd/locale/en_US'
import viVN from 'antd/locale/vi_VN'
import type { ReactNode } from 'react'
import type { Locale } from '@/lib/i18n'
import { tokens } from '@/lib/tokens'

const theme = {
  token: {
    colorPrimary: tokens.cta,
    colorPrimaryHover: tokens.ctaHover,
    colorError: tokens.error,
    colorText: tokens.ink,
    colorTextHeading: tokens.navy,
    colorTextPlaceholder: tokens.muted,
    colorBorder: tokens.field,
    colorBgContainer: tokens.white,
    borderRadius: 8,
    borderRadiusLG: 8,
    fontFamily: 'inherit',
    fontSize: 16,
    fontSizeLG: 16,
    controlHeight: 48,
    controlHeightLG: 48,
  },
}

export function AntdProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <AntdRegistry layer>
      <ConfigProvider locale={locale === 'vi' ? viVN : enUS} theme={theme}>
        {children}
      </ConfigProvider>
    </AntdRegistry>
  )
}
