import { esc } from '../lib/html.mjs';
import { t, tList } from '../lib/i18n.mjs';
import { routes, localePath } from '../lib/routes.mjs';
import { site, primaryCta } from '../data/site.mjs';
import { products } from '../data/products.mjs';
import { layout, breadcrumbSchema, faqSchema } from '../templates/layout.mjs';
import { s, breadcrumbs, ctaBand, faqBlock, checkList, kilim } from '../templates/components.mjs';
import { iconTile } from '../templates/icons.mjs';
import { classroomVisual, storefrontVisual } from '../templates/product-visuals.mjs';

const visuals = {
  iranroom: classroomVisual,
  exsora: storefrontVisual,
};

const captions = {
  iranroom: {
    fa: 'یک جلسه‌ی زنده: ویدئوها، تخته‌ی مشترک، یادآوری پیامکی و دریافت شهریه',
    en: 'One live session: video feeds, the shared board, the SMS reminder and tuition collection',
  },
  exsora: {
    fa: 'فروشگاه ساخته‌شده از پست‌ها، سفارش پرداخت‌شده و وضعیت ارسال',
    en: 'The store built from posts, a paid order and its shipping state',
  },
};

/**
 * Generic product page driven by src/data/products.mjs.
 * Bidar is excluded here — it keeps its own, richer page (src/pages/bidar.mjs).
 */
export function productPage(locale, product, assets) {
  const str = s(locale);
  const name = t(product.name, locale);
  const appHref = product.url;
  const trail = [
    { label: str.breadcrumbHome, href: localePath(routes.home, locale) },
    { label: name, href: localePath(`/${product.route}`, locale) },
  ];

  const visual = visuals[product.key];
  const heroVisual = `<section class="hero">
  <div class="container hero-grid">
    <div>
      <p class="eyebrow">${esc(t(product.hero.eyebrow, locale))}</p>
      <h1>${esc(t(product.hero.title, locale))}</h1>
      <p class="lead">${esc(t(product.hero.lead, locale))}</p>
      <div class="btn-row">
        <a class="btn btn-primary btn-lg" href="${esc(appHref)}" target="_blank" rel="noopener" data-event="product_app_open" data-event-location="${esc(product.key)}_hero" dir="ltr">${esc(product.domain)}</a>
        <a class="btn btn-secondary btn-lg" href="${esc(t(primaryCta.path, locale))}" data-event="${primaryCta.event}" data-event-location="${esc(product.key)}_hero">${esc(t(primaryCta.label, locale))}</a>
      </div>
      ${checkList(tList(product.hero.bullets, locale))}
    </div>
    <div class="hero-visual">
      <div class="ix-arch-frame">${visual(locale)}</div>
      <p class="product-caption">${esc(t(captions[product.key], locale))}</p>
    </div>
  </div>
</section>
${kilim({ tight: true })}`;

  const features = `<section class="section" id="features">
  <div class="container">
    <div class="section-head">
      <h2>${esc(t({ fa: 'چه کاری برایتان می‌کند', en: 'What it does for you' }, locale))}</h2>
      <p>${esc(t(product.pitch, locale))}</p>
    </div>
    <div class="grid grid-3 tile-wall">
      ${product.features
        .map(
          (f) => `<article class="card reveal">
      ${iconTile(f.icon)}
      <h3>${esc(t(f.title, locale))}</h3>
      <p class="muted">${esc(t(f.text, locale))}</p>
    </article>`
        )
        .join('\n')}
    </div>
  </div>
</section>`;

  const flow = `<section class="section section-tint" id="how">
  <div class="container split split-top">
    <div>
      <p class="eyebrow">${esc(t({ fa: 'شروع کار', en: 'Getting started' }, locale))}</p>
      <h2>${esc(t({ fa: 'سه قدم تا اولین جلسه', en: 'Three steps to the first session' }, locale))}</h2>
      <ol class="process-list" style="grid-template-columns:1fr">
        ${product.flow
          .map(
            (step, i) => `<li><strong>${esc(t({ fa: `قدم ${i + 1}`, en: `Step ${i + 1}` }, locale))} · ${esc(t(step.title, locale))}</strong><span>${esc(t(step.text, locale))}</span></li>`
          )
          .join('\n')}
      </ol>
    </div>
    <div>
      <h3 style="margin-block-start:0">${esc(t({ fa: 'در یک نگاه', en: 'At a glance' }, locale))}</h3>
      ${checkList(tList(product.hero.bullets, locale))}
      <p class="muted">${esc(t(product.pricing.note, locale))}</p>
    </div>
  </div>
</section>`;

  const pricing = `<section class="section" id="pricing">
  <div class="container">
    <div class="section-head is-centered">
      <h2>${esc(t(product.pricing.title, locale))}</h2>
      <p>${esc(t(product.pricing.lead, locale))}</p>
    </div>
    <div class="price-grid">
      ${product.pricing.tiers
        .map(
          (tier) => `<article class="card price-card${tier.featured ? ' is-featured' : ''} reveal">
      <h3>${esc(t(tier.name, locale))}</h3>
      <p class="price-value">${esc(t(tier.price, locale))}</p>
      ${checkList(tList(tier.items, locale))}
      <a class="btn ${tier.featured ? 'btn-primary' : 'btn-secondary'} btn-block" href="${esc(appHref)}" target="_blank" rel="noopener" data-event="product_pricing_click" data-event-location="${esc(product.key)}">${esc(t({ fa: 'شروع کنید', en: 'Get started' }, locale))}</a>
    </article>`
        )
        .join('\n')}
    </div>
    <p class="muted" style="margin-block-start:var(--space-3);text-align:center">${esc(t(product.pricing.note, locale))}</p>
  </div>
</section>`;

  const siblings = products.filter((p) => p.key !== product.key);
  const others = `<section class="section section-warm" id="products">
  <div class="container">
    <div class="section-head">
      <h2>${esc(t({ fa: 'محصولات دیگر ایران اکسپدیا', en: 'Other IranExpedia products' }, locale))}</h2>
      <p>${esc(t({ fa: 'هر سه محصول را همین تیم می‌سازد و نگه می‌دارد.', en: 'All three are built and run by the same team.' }, locale))}</p>
    </div>
    <div class="grid grid-2 tile-wall">
      ${siblings
        .map(
          (p) => `<a class="card card-link reveal" href="${esc(localePath(`/${p.route}`, locale))}">
      <p class="eyebrow">${esc(t(p.category, locale))}</p>
      <h3>${esc(t(p.name, locale))}</h3>
      <p class="muted">${esc(t(p.pitch, locale))}</p>
    </a>`
        )
        .join('\n')}
    </div>
  </div>
</section>`;

  const body = [
    breadcrumbs(locale, trail),
    heroVisual,
    features,
    flow,
    pricing,
    faqBlock(locale, product.faq),
    others,
    ctaBand(locale, {
      title: t({ fa: 'سوالی درباره‌ی این محصول دارید؟', en: 'A question about this product?' }, locale),
      text: t(
        {
          fa: 'بگویید کسب‌وکارتان چه شکلی است؛ همان اول می‌گوییم همین محصول کافی است یا سفارش‌سازی لازم دارد.',
          en: 'Tell us what your business looks like and we will say up front whether this product is enough or something needs to be built around it.',
        },
        locale
      ),
      primary: { label: t(primaryCta.label, locale), href: t(primaryCta.path, locale), event: primaryCta.event },
      secondary: { label: t({ fa: `ورود به ${name}`, en: `Open ${name}` }, locale), href: appHref, event: 'product_app_open' },
      location: `${product.key}_final`,
    }),
  ].join('\n');

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    applicationCategory: product.key === 'iranroom' ? 'EducationalApplication' : 'BusinessApplication',
    operatingSystem: 'Web',
    url: appHref,
    description: t(product.hero.lead, locale),
    inLanguage: ['fa', 'en'],
    featureList: product.features.map((f) => t(f.title, locale)),
    aggregateOffer: {
      '@type': 'AggregateOffer',
      priceCurrency: 'IRR',
      lowPrice: String(lowestPrice(product)),
      highPrice: String(lowestPrice(product)),
      offerCount: String(product.pricing.tiers.length),
    },
    provider: { '@id': `${site.domain}/#organization` },
  };

  return layout(
    {
      locale,
      path: `/${product.route}`,
      navKey: 'products',
      pageId: product.key,
      title: t(
        {
          fa: `${name} | ${t(product.category, 'fa')} — ایران اکسپدیا`,
          en: `${name} | ${t(product.category, 'en')} — IranExpedia`,
        },
        locale
      ),
      description: t({ fa: t(product.pitch, 'fa'), en: t(product.pitch, 'en') }, locale),
      schema: [softwareSchema, breadcrumbSchema(locale, trail), faqSchema(product.faq, locale, t)],
      body,
    },
    assets
  );
}

/** Prices are written as display strings; keep schema honest with a lookup. */
function lowestPrice(product) {
  const rials = { iranroom: 5550000, exsora: 8700000 };
  return rials[product.key] ?? 0;
}
