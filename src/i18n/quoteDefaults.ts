import type { SupportedLocale } from './tools';

export interface QuoteItem {
  text: string;
  author: string;
}

export interface LocaleQuoteConfig {
  defaultQuote: string;
  defaultAuthor: string;
  emptyFallback: string;
  samples: QuoteItem[];
}

export const QUOTE_DEFAULTS: Record<SupportedLocale, LocaleQuoteConfig> = {
  en: {
    defaultQuote: 'Change the world by being yourself.',
    defaultAuthor: 'Amy Poehler',
    emptyFallback: 'Type your quote here...',
    samples: [
      { text: 'Change the world by being yourself.', author: 'Amy Poehler' },
      { text: 'Simplicity is prerequisite for reliability.', author: 'Edsger W. Dijkstra' },
      { text: 'We see things they will never see.', author: 'Oasis' },
      { text: 'Make it work, make it right, make it fast.', author: 'Kent Beck' },
      { text: 'Focus is saying no to 1,000 other good ideas.', author: 'Steve Jobs' },
      { text: 'Choose to be optimistic, it feels better.', author: 'Dalai Lama' },
    ],
  },
  es: {
    defaultQuote: 'Todo lo que puedes imaginar es real.',
    defaultAuthor: 'Pablo Picasso',
    emptyFallback: 'Escribe tu cita aquí...',
    samples: [
      { text: 'Todo lo que puedes imaginar es real.', author: 'Pablo Picasso' },
      { text: 'La simplicidad es la máxima sofisticación.', author: 'Leonardo da Vinci' },
      { text: 'Cambia el mundo siendo tú mismo.', author: 'Amy Poehler' },
      { text: 'Hazlo funcionar, hazlo bien, hazlo rápido.', author: 'Kent Beck' },
      { text: 'Enfocarse es decir no a otras mil buenas ideas.', author: 'Steve Jobs' },
      { text: 'Elige ser optimista, se siente mejor.', author: 'Dalai Lama' },
    ],
  },
  pt: {
    defaultQuote: 'Tudo vale a pena se a alma não é pequena.',
    defaultAuthor: 'Fernando Pessoa',
    emptyFallback: 'Digite sua citação aqui...',
    samples: [
      { text: 'Tudo vale a pena se a alma não é pequena.', author: 'Fernando Pessoa' },
      { text: 'A simplicidade é o último grau de sofisticação.', author: 'Leonardo da Vinci' },
      { text: 'Mude o mundo sendo você mesmo.', author: 'Amy Poehler' },
      { text: 'Faça funcionar, faça certo, faça rápido.', author: 'Kent Beck' },
      { text: 'Foco é dizer não para outras mil boas ideias.', author: 'Steve Jobs' },
      { text: 'Escolha ser otimista, faz você se sentir melhor.', author: 'Dalai Lama' },
    ],
  },
  ko: {
    defaultQuote: '자신만의 모습으로 세상을 바꾸세요.',
    defaultAuthor: '에이미 포엘러',
    emptyFallback: '여기에 인용구를 입력하세요...',
    samples: [
      { text: '자신만의 모습으로 세상을 바꾸세요.', author: '에이미 포엘러' },
      { text: '단순함은 신뢰성의 필수 조건이다.', author: '에츠허르 데이크스트라' },
      { text: '작동하게 만들고, 올바르게 만들고, 빠르게 만들어라.', author: '켄트 벡' },
      { text: '집중이란 다른 천 가지 좋은 아이디어에 아니오라고 말하는 것이다.', author: '스티브 잡스' },
      { text: '낙관적이 되기로 선택하라. 기분이 훨씬 나아진다.', author: '달라이 라마' },
      { text: '상상할 수 있는 모든 것은 현실이 된다.', author: '파블로 피카소' },
    ],
  },
};

export function getQuoteDefaults(locale: string | null | undefined): LocaleQuoteConfig {
  if (locale && locale in QUOTE_DEFAULTS) {
    return QUOTE_DEFAULTS[locale as SupportedLocale];
  }
  return QUOTE_DEFAULTS.en;
}
