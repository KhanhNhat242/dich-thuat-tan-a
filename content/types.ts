type Section = { title: string; lead?: string }

export type Content = {
  meta: { title: string; description: string; ogAlt: string }
  skip: string
  nav: {
    label: string
    items: { id: string; label: string }[]
    open: string
    close: string
    language: string
    call: string
    home: string
  }
  hero: { title: [string, string, string]; lead: string; primary: string; zalo: string }
  services: Section & { typesLabel: string; includesLabel: string; cta: string }
  purposes: Section
  papers: Section & { imageAlt: string }
  about: Section & { usps: { title: string; text: string; link: string }[] }
  process: Section & { cta: string; steps: { title: string; text: string }[] }
  faq: Section & { contact: string }
  form: Section & {
    stepsLabel: string
    steps: [string, string, string]
    stepDone: string
    prefilled: string
    typeReset: string
    errorTitle: string
    errorsFixed: string
    howToSend: string
    callPrompt: string
    name: string
    namePlaceholder: string
    phone: string
    phonePlaceholder: string
    country: string
    visaType: string
    visaTypePlaceholder: string
    visaTypeDisabled: string
    unsure: string
    office: string
    officePlaceholder: string
    addons: string
    addonOptions: { value: string; label: string }[]
    note: string
    notePlaceholder: string
    consent: string
    submit: string
    optional: string
    purposeHint: string
    errors: { name: string; phone: string; phoneInvalid: string; country: string; visaType: string; consent: string }
    done: {
      title: string
      text: string
      send: string
      copied: string
      copiedShort: string
      copyFailed: string
      edit: string
      messageTitle: string
    }
  }
  offices: Section & { directions: string; call: string }
  footer: {
    about: string
    contact: string
    explore: string
    translationSite: string
    facebook: string
    rights: string
  }
  disclaimer: string
  floating: { label: string; zalo: string; messenger: string; call: string }
}
