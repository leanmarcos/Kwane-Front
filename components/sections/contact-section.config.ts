import { BRAND, emailHref } from '@/lib/site-data'

export const STUDIO_EMAIL = emailHref(
  `Project enquiry — ${BRAND.name}`,
  `Hi ${BRAND.name},\n\nHere's what I'm planning to shoot:\n\nWhere:\nWhen:\nWhat I need to bring back:\n\nThanks,`
)

export const DEMO_EMAIL = emailHref(
  `Field demo request — ${BRAND.name}`,
  `Hi ${BRAND.name},\n\nI'd like to book a field demo. I'm based in:\n\nTools I'm curious about:\n\nThanks,`
)

export const SUPPORT_EMAIL = emailHref(`Support request — ${BRAND.name}`)
