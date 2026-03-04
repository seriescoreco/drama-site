import type { Lang } from './languages';

export const translations: Record<Lang, Record<string, string>> = {
  pt: {
    'nav.home': 'Início',
    'nav.series': 'Séries',
    'nav.about': 'Sobre',
    'seo.description': 'Descubra e avalie suas séries favoritas. Reviews, rankings e recomendações de dramas asiáticos e séries do mundo todo.',
    'footer.rights': 'Todos os direitos reservados',
  },
  en: {
    'nav.home': 'Home',
    'nav.series': 'Series',
    'nav.about': 'About',
    'seo.description': 'Discover and rate your favorite series. Reviews, rankings and recommendations for Asian dramas and series from around the world.',
    'footer.rights': 'All rights reserved',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.series': 'Series',
    'nav.about': 'Acerca',
    'seo.description': 'Descubre y califica tus series favoritas. Reseñas, rankings y recomendaciones de dramas asiáticos y series de todo el mundo.',
    'footer.rights': 'Todos los derechos reservados',
  },
};
