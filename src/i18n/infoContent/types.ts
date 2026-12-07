export interface InfoSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface InfoPageBody {
  sections: InfoSection[];
}

export interface ContactPageContent {
  introSections: InfoSection[];
  channels: {
    label: string;
    email: string;
    description: string;
  }[];
  form: {
    heading: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    copyFallbackLabel: string;
    requiredNote: string;
    errors: {
      nameRequired: string;
      emailInvalid: string;
      messageTooShort: string;
    };
    successTitle: string;
    successBody: string;
    copiedFeedback: string;
  };
  faqHeading: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface LocaleInfoContent {
  lastUpdatedLabel: string;
  homeBreadcrumb: string;
  relatedPagesTitle: string;
  about: InfoPageBody;
  privacy: InfoPageBody;
  terms: InfoPageBody;
  disclaimer: InfoPageBody;
  cookies: InfoPageBody;
  contact: ContactPageContent;
}
