import { esc, markPlaceholders } from '../lib/html.mjs';
import { t, tList, localizeDigits } from '../lib/i18n.mjs';
import { routes, localePath } from '../lib/routes.mjs';
import { site, primaryCta, processSteps } from '../data/site.mjs';
import { products } from '../data/products.mjs';
import { faq } from '../data/pages.mjs';
import { layout, organizationSchema, websiteSchema, itemListSchema } from '../templates/layout.mjs';
import { faqBlock, testimonialBlock, ctaBand, checkList } from '../templates/components.mjs';
import { iconTile } from '../templates/icons.mjs';
import { classroomVisual, storefrontVisual } from '../templates/product-visuals.mjs';
import { unifiedInboxVisual } from '../templates/visuals.mjs';
import { neuralMesh, signalLoop, businessMesh } from '../templates/neural.mjs';

/**
 * Homepage. The argument is a network: customer signals arrive from many
 * channels, one shared record decides and acts, people handle the parts that
 * need a person. The three products stay the proof that this is shipping
 * software, not a category claim — every metric still comes from site.stats,
 * where unverified numbers keep their [X] marker.
 */

const heroVisual = {
  iranroom: classroomVisual,
  exsora: storefrontVisual,
  bidar: unifiedInboxVisual,
};

const mesh = {
  sources: {
    fa: ['واتساپ', 'دیوار', 'اینستاگرام', 'تماس', 'وب‌سایت'],
    en: ['WhatsApp', 'Divar', 'Instagram', 'Call', 'Website'],
  },
  out: {
    fa: ['پاسخ فوری', 'پیشنهاد قیمت', 'ارجاع به آدم'],
    en: ['Instant reply', 'Quote', 'To a human'],
  },
  aria: {
    fa: 'شبکه‌ی عصبی فروش: پنج کانال پیام وارد سه لایه‌ی تصمیم می‌شوند و به پاسخ، پیشنهاد قیمت و تحویل به کارشناس تبدیل می‌شوند.',
    en: 'A sales neural network: five message channels enter three decision layers and leave as an instant reply, a quote or a handoff to a person.',
  },
};

const rail = {
  fa: ['واتساپ', 'دیوار', 'اینستاگرام', 'تماس تلفنی', 'وب‌سایت', 'پنل فروش'],
  en: ['WhatsApp', 'Divar', 'Instagram', 'Phone', 'Website', 'Sales panel'],
};

const loopStages = [
  {
    short: { fa: 'شنود', en: 'Sense' },
    label: { fa: 'جمع سیگنال', en: 'Signals collected' },
    text: {
      fa: 'پیام واتساپ، دایرکت اینستاگرام، آگهی دیوار و تماس تلفنی در یک گفتگو برای همان مشتری شمرده می‌شود؛ نه ده صندوق جدا.',
      en: 'WhatsApp messages, Instagram directs, Divar ads and phone calls are counted as one conversation per customer — not ten separate inboxes.',
    },
  },
  {
    short: { fa: 'تشخیص', en: 'Read' },
    label: { fa: 'قصدسنجی', en: 'Intent read' },
    text: {
      fa: 'ایجنت می‌فهمد مشتری قیمت می‌خواهد، وقت مشاوره، یا فقط سلام کرده. مرحله‌ی فروش و اولویت خودش مشخص می‌شود.',
      en: 'The agent tells whether the customer wants a price, a booking or just said hello. The deal stage and its priority come out of that.',
    },
  },
  {
    short: { fa: 'تصمیم', en: 'Decide' },
    label: { fa: 'ساخت پاسخ', en: 'Answer composed' },
    text: {
      fa: 'پاسخ از لیست قیمت، مدارک و سوابق خودِ شما ساخته می‌شود — نه از دانش عمومی یک مدل. هر عددی که قول داده می‌شود، جای قابل‌برگشت دارد.',
      en: 'The answer is built from your own price list, documents and history — not a general model’s opinion. Every number it quotes is traceable.',
    },
  },
  {
    short: { fa: 'اقدام', en: 'Act' },
    label: { fa: 'ارسال و پیگیری', en: 'Sent and chased' },
    text: {
      fa: 'پاسخ می‌رود، قرار ثبت می‌شود، پیگیری زمان‌بندی می‌شود؛ گفتگوهای حساس همان لحظه به کارشناس تحویل داده می‌شود.',
      en: 'The reply goes out, the booking is written, the follow-up is scheduled; the delicate conversations are handed to a specialist in that moment.',
    },
  },
  {
    short: { fa: 'حافظه', en: 'Remember' },
    label: { fa: 'ثبت و بهتر شدن', en: 'Recorded and sharper' },
    text: {
      fa: 'پرونده‌ی مشتری به‌روز می‌شود و چرخه‌ی بعدی با همان حافظه شروع می‌شود. اینجا چیزی که یاد گرفته‌اید انبار نمی‌شود، خرج می‌شود.',
      en: 'The customer record is updated and the next cycle starts with that memory. What the loop learns gets spent, not stored.',
    },
  },
];

const capabilities = [
  {
    icon: 'agent',
    title: { fa: 'ایجنت روی دانش خودتان', en: 'An agent on your own knowledge' },
    text: {
      fa: 'سوال‌های تکراری مشتری از مدارک، لیست قیمت و سوابق شما پاسخ داده می‌شود؛ در واتساپ، دایرکت یا روی سایت خودتان.',
      en: 'Repeated customer questions answered from your documents, price list and history — inside WhatsApp, Direct or on your own site.',
    },
  },
  {
    icon: 'task',
    title: { fa: 'خط لوله‌ی پیگیری', en: 'The follow-up pipeline' },
    text: {
      fa: 'لید سرد نمی‌شود: یادآور، پیام مرحله‌ای و گزارش کارشناس تنظیم می‌شود؛ تصمیم نهایی دست آدم می‌ماند.',
      en: 'Leads stop going cold: reminders, staged messages and a rep report are set up; the final call stays with a person.',
    },
  },
  {
    icon: 'automation',
    title: { fa: 'وصل کردن سیستم‌های موجود', en: 'Wiring what you already run' },
    text: {
      fa: 'CRM، حسابداری، انبار و پیام‌رسان‌ها با هم حرف بزنند بدون اینکه هیچ‌کدام عوض شود. جواب ندهد، همان ابزار را می‌سازیم.',
      en: 'Your CRM, accounting, warehouse and messengers talking to each other without replacing any of them. If nothing fits, we build that tool.',
    },
  },
  {
    icon: 'presence',
    title: { fa: 'ساخت و نگهداری در ایران', en: 'Built and kept running in Iran' },
    text: {
      fa: 'زیرساخت داخل، پرداخت ریالی، پشتیبانی فارسی و پایش دائمی — همان چیزی که روی محصولات خودمان اجرا می‌کنیم.',
      en: 'Local infrastructure, rial payments, Persian support and permanent monitoring — the same setup our own products run on.',
    },
  },
];

const meshSystems = {
  fa: ['واتساپ', 'دیوار', 'اینستاگرام', 'CRM', 'حسابداری', 'وب‌سایت'],
  en: ['WhatsApp', 'Divar', 'Instagram', 'CRM', 'Accounting', 'Website'],
};

function productCard(locale, product, i) {
  const visual = heroVisual[product.key];
  const bullets = tList(product.bullets || (product.hero && product.hero.bullets) || product.pitch, locale).slice(0, 3);
  return `<article class="ix-product reveal" style="--i:${i}">
  <div class="ix-product-head">
    <p class="ix-product-category">${esc(t(product.category, locale))}</p>
    <h3>${esc(t(product.name, locale))}</h3>
    <p class="ix-product-pitch">${esc(t(product.pitch, locale))}</p>
  </div>
  <div class="ix-product-visual" aria-hidden="true">${visual ? visual(locale) : ''}</div>
  <ul class="ix-product-points">
    ${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
  </ul>
  <div class="ix-product-actions">
    <a class="btn btn-primary btn-sm" href="${esc(localePath(`/${product.route}`, locale))}" data-event="product_page_open" data-event-location="${esc(product.key)}_card">${esc(t({ fa: 'صفحه‌ی محصول', en: 'Product page' }, locale))}</a>
    <a class="link-arrow" href="${esc(product.url)}" target="_blank" rel="noopener" dir="ltr" data-event="product_app_open" data-event-location="${esc(product.key)}_card">${esc(product.domain)}</a>
  </div>
</article>`;
}

export function homePage(locale, assets) {
  const name = t(site.name, locale);

  const hero = `<section class="ix-hero">
  <div class="container ix-hero-grid">
    <div class="ix-hero-copy">
      <p class="eyebrow">${esc(t({ fa: 'فروش در دوران هوش مصنوعی', en: 'Sales in the age of AI' }, locale))}</p>
      <h1>${esc(
        t(
          {
            fa: 'هر سیگنال مشتری را به یک تصمیم فروش تبدیل کنید.',
            en: 'Turn every customer signal into a sales decision.',
          },
          locale
        )
      )}</h1>
      <p class="lead">${esc(
        t(
          {
            fa: `${name} برای کسب‌وکار ایرانی یک شبکه می‌سازد: واتساپ، دیوار، اینستاگرام و تماس در یک مغز مشترک جمع می‌شوند، ایجنت‌ها پاسخ می‌دهند و پیگیری می‌کنند، و آدم‌ها فقط جایی وارد می‌شوند که واقعاً لازم است.`,
            en: `${name} builds one network for Iranian businesses: WhatsApp, Divar, Instagram and calls converge on a shared brain, agents answer and chase the follow-ups, and people step in only where a person is actually needed.`,
          },
          locale
        )
      )}</p>
      <div class="btn-row">
        <a class="btn btn-primary btn-lg" href="#loop" data-event="loop_scroll" data-event-location="hero">${esc(t({ fa: 'حلقه‌ی عملیات', en: 'See the loop' }, locale))}</a>
        <a class="btn btn-secondary btn-lg" href="${esc(t(primaryCta.path, locale))}" data-event="${primaryCta.event}" data-event-location="hero">${esc(t(primaryCta.label, locale))}</a>
      </div>
      <ul class="ix-rail">
        <li class="ix-rail-item"><span class="ix-rail-dot" aria-hidden="true"></span><b>${esc(t({ fa: 'جریان سیگنال', en: 'Live signal flow' }, locale))}</b></li>
        ${tList(rail, locale)
          .map((item) => `<li class="ix-rail-item"><span class="ix-rail-dot" aria-hidden="true"></span>${esc(item)}</li>`)
          .join('')}
      </ul>
    </div>
    <div class="ix-hero-graph">
      ${neuralMesh(locale, { sources: tList(mesh.sources, locale), out: tList(mesh.out, locale), aria: t(mesh.aria, locale) })}
    </div>
  </div>
</section>`;

  const stats = `<ul class="ix-stats">
  ${site.stats
    .map(
      (stat) => `<li class="ix-stat">
    <span class="ix-stat-num${stat.placeholder ? ' placeholder-value' : ''}">${esc(localizeDigits(stat.value, locale))}</span>
    <span class="ix-stat-label">${esc(t(stat.label, locale))}</span>
  </li>`
    )
    .join('\n  ')}
</ul>`;

  const loop = `<section class="ix-ink" id="loop">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">${esc(t({ fa: 'شبکه‌ی مدیریتی کسب‌وکار', en: 'The business mesh' }, locale))}</p>
      <h2>${esc(t({ fa: 'در دوران هوش مصنوعی، برنده کسی است که حلقه‌ی سریع‌تر دارد', en: 'In the AI era the winner is whoever closes the loop faster' }, locale))}</h2>
      <p>${esc(
        t(
          {
            fa: 'سیگنالی که دیر پاسخ بگیرد سرد می‌شود. کاری که ما می‌سازیم یک حلقه‌ی بسته است: شنیدن، تشخیص، تصمیم، اقدام، حافظه — و چرخه‌ی بعدی از همان‌جا هوشمندتر شروع می‌شود.',
            en: 'A signal answered late goes cold. What we build is a closed loop: sense, read, decide, act, remember — and the next cycle starts sharper from exactly there.',
          },
          locale
        )
      )}</p>
    </div>
    ${stats}
    <div class="ix-loop-grid">
      ${signalLoop(locale, {
        center: { title: t(site.product.name, locale), sub: t({ fa: 'مغز مشترک', en: 'shared brain' }, locale) },
        stages: loopStages.map((stage) => ({ short: t(stage.short, locale), label: t(stage.label, locale) })),
      })}
      <ol class="ix-loop-list">
        ${loopStages
          .map(
            (stage) => `<li class="ix-loop-item">
      <h3>${esc(t(stage.label, locale))}</h3>
      <p>${esc(t(stage.text, locale))}</p>
    </li>`
          )
          .join('\n        ')}
      </ol>
    </div>
  </div>
</section>`;

  const grid = `<section class="ix-section" id="products">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">${esc(t({ fa: 'محصولات ما', en: 'Our products' }, locale))}</p>
      <h2>${esc(t({ fa: 'سه محصول زنده که این شبکه روی همان‌ها می‌چرخد', en: 'Three live products this network runs on' }, locale))}</h2>
      <p>${esc(
        t(
          {
            fa: 'ایران‌روم، اکسورا و بیدار آنلاین است، کاربر واقعی دارد و پشتیبانی فارسی می‌گیرد. هرچه روی یکی ساخته شود، به همان مغز مشترک اضافه می‌شود. روی هر کلیک کنید تا قابلیت‌ها و قیمت را ببینید.',
            en: 'IranRoom, Exsora and Bidar are live, have real users and Persian support. Whatever is built on one of them is added to the same shared brain. Open one to see features and pricing.',
          },
          locale
        )
      )}</p>
    </div>
    <div class="ix-product-grid">
      ${products.map((p, i) => productCard(locale, p, i)).join('\n')}
    </div>
  </div>
</section>`;

  const meshBand = `<section class="ix-section ix-section-tint" id="mesh">
  <div class="container ix-mesh-grid">
    <div>
      <p class="eyebrow">${esc(t({ fa: 'شبکه‌ی کسب‌وکار شما', en: 'Your own mesh' }, locale))}</p>
      <h2>${esc(t({ fa: 'هیچ سیستمی جابه‌جا نمی‌شود؛ همه به یک رکورد وصل می‌شوند', en: 'Nothing gets replaced; everything connects to one record' }, locale))}</h2>
      <p>${esc(
        t(
          {
            fa: 'مدیریت ایجنتیک یعنی همان واتساپ، همان CRM و همان نرم‌افزار حسابداری، ولی با یک پرونده‌ی مشترک از مشتری. ایجنت روی این پرونده می‌خواند و می‌نویسد، نه روی یک کپی که روز بعد کهنه شده.',
            en: 'Agentic management means your same WhatsApp, your same CRM and your same accounting tool, behind one shared customer record. The agents read and write that record, not a copy of it that goes stale by tomorrow.',
          },
          locale
        )
      )}</p>
      <ul class="ix-mesh-legend">
        <li><span class="ix-legend-key is-live" aria-hidden="true"></span><span><b>${esc(t({ fa: 'رکورد مشترک', en: 'The shared record' }, locale))}</b> — ${esc(
          t({ fa: 'یک مشتری، یک پرونده، تمام کانال‌ها.', en: 'one customer, one file, every channel.' }, locale)
        )}</span></li>
        <li><span class="ix-legend-key" aria-hidden="true"></span><span><b>${esc(t({ fa: 'سیستم‌های موجود', en: 'Systems you already run' }, locale))}</b> — ${esc(
          t({ fa: 'وصل می‌شوند، جایگزین نمی‌شوند.', en: 'connected, never replaced.' }, locale)
        )}</span></li>
        <li><span class="ix-legend-key is-hot" aria-hidden="true"></span><span><b>${esc(t({ fa: 'ایجنت‌ها', en: 'The agents' }, locale))}</b> — ${esc(
          t({ fa: 'روی همان پرونده تصمیم می‌گیرند و کار ثبت می‌کنند.', en: 'decide and log work against that same file.' }, locale)
        )}</span></li>
      </ul>
      <div class="btn-row">
        <a class="btn btn-primary" href="${esc(localePath(routes.services, locale))}" data-event="services_open" data-event-location="mesh">${esc(t({ fa: 'خدمات و اتوماسیون', en: 'Services and automation' }, locale))}</a>
        <a class="link-arrow" href="${esc(localePath(routes.contact, locale))}" data-event="mesh_audit" data-event-location="mesh">${esc(t({ fa: 'شبکه‌ی خودتان را نقشه کنیم', en: 'Map your own mesh' }, locale))}</a>
      </div>
    </div>
    ${businessMesh(locale, { hub: t({ fa: 'مشتری', en: 'Customer' }, locale), systems: tList(meshSystems, locale) })}
  </div>
</section>`;

  const agentCards = `<section class="ix-section" id="ai">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">${esc(t({ fa: 'مدیریت ایجنتیک', en: 'Agentic operations' }, locale))}</p>
      <h2>${esc(t({ fa: 'ایجنت‌هایی که کار را تمام می‌کنند، نه فقط جواب می‌دهند', en: 'Agents that finish the job, not only reply' }, locale))}</h2>
      <p>${esc(
        t(
          {
            fa: 'همان تیمی که این سه محصول را ساخته حلقه‌ی ایجنتیک را برای شرکت شما می‌چیند — روی داده‌ها و سیستم‌های خودتان.',
            en: 'The same team that built these three products sets up the agentic loop for your company — on your own data and systems.',
          },
          locale
        )
      )}</p>
    </div>
    <div class="ix-cap-grid">
      ${capabilities
        .map(
          (a, i) => `<article class="ix-cap reveal" style="--i:${i}">
      ${iconTile(a.icon)}
      <span class="ix-cap-idx">${esc(String(i + 1).padStart(2, '0'))}</span>
      <h3>${esc(t(a.title, locale))}</h3>
      <p>${esc(t(a.text, locale))}</p>
    </article>`
        )
        .join('\n      ')}
    </div>
    ${checkList(
      tList(
        {
          fa: [
            'ابتدا نیاز را با شما می‌نویسیم، بعد قیمت می‌دهیم',
            'کد و دیتابیس مال شماست؛ خروجی مستند تحویل می‌شود',
            'هم‌زمان با محصولات خودمان نگهداری می‌شود',
          ],
          en: [
            'We write the requirement with you first, then price it',
            'The code and the data stay yours; handover is documented',
            'Maintained with the same rigour as our own products',
          ],
        },
        locale
      )
    )}
  </div>
</section>`;

  const steps = `<section class="ix-section ix-section-tint" id="how">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">${esc(t({ fa: 'روش کار', en: 'How we work' }, locale))}</p>
      <h2>${esc(t({ fa: 'از گفتگو تا نگهداری، یک تیم روی همان حلقه', en: 'From conversation to upkeep, one team on that same loop' }, locale))}</h2>
    </div>
    <ol class="ix-steps">
      ${processSteps
        .map(
          (step, i) => `<li class="reveal" style="--i:${i}">
      <span class="ix-step-num">${esc(step.step)}</span>
      <strong>${esc(t(step.title, locale))}</strong>
      <span>${esc(t(step.text, locale))}</span>
    </li>`
        )
        .join('')}
    </ol>
  </div>
</section>`;

  const company = `<section class="ix-section ix-section-tint" id="company">
  <div class="container ix-company">
    <div>
      <p class="eyebrow">${esc(t({ fa: 'درباره‌ی شرکت', en: 'About the company' }, locale))}</p>
      <h2>${esc(t({ fa: 'یک شرکت مادر، سه محصول، یک شبکه', en: 'One parent, three products, one network' }, locale))}</h2>
      <p>${esc(
        t(
          {
            fa: 'ایران‌روم، اکسورا و بیدار از یک تیم بیرون آمده‌اند: همان مهندسان، همان زیرساخت داخلی، همان پشتیبانی. چیزی که در یکی جواب داده، به دو تای دیگر هم اضافه می‌شود — و به حلقه‌ای که برای شما می‌سازیم.',
            en: 'IranRoom, Exsora and Bidar came out of one team: the same engineers, the same local infrastructure, the same support. What works in one of them gets added to the other two — and to the loop we build for you.',
          },
          locale
        )
      )}</p>
      <dl class="ix-facts">
        <div><dt>${esc(t({ fa: 'دفتر', en: 'Office' }, locale))}</dt><dd>${esc(t(site.contact.address, locale))}</dd></div>
        <div><dt>${esc(t({ fa: 'تماس', en: 'Talk to us' }, locale))}</dt><dd dir="ltr">${esc(t(site.contact.phoneDisplay, locale))}</dd></div>
        <div><dt>${esc(t({ fa: 'ساعات کاری', en: 'Hours' }, locale))}</dt><dd>${esc(t(site.contact.hours, locale))}</dd></div>
        <div><dt>${esc(t({ fa: 'زبان‌ها', en: 'Languages' }, locale))}</dt><dd>${esc(t({ fa: 'فارسی · English', en: 'Persian · English' }, locale))}</dd></div>
      </dl>
    </div>
    <ul class="ix-industries">
      <li class="ix-industries-title">${esc(t({ fa: 'در این حوزه‌ها کار می‌کنیم', en: 'Industries we work in' }, locale))}</li>
      ${tList(site.industries, locale)
        .map((name2) => `<li>${esc(name2)}</li>`)
        .join('')}
    </ul>
  </div>
</section>`;

  const body = [
    hero,
    loop,
    grid,
    meshBand,
    agentCards,
    steps,
    company,
    testimonialBlock(locale, {
      title: t({ fa: 'کسب‌وکارهایی که با ما کار می‌کنند', en: 'Businesses working with us' }, locale),
      variant: 'home',
    }),
    faqBlock(locale, faq),
    ctaBand(locale, {
      title: t({ fa: 'شبکه‌ی فروش خود را روی یک نقشه ببینید', en: 'See your whole sales network on one map' }, locale),
      text: markPlaceholders(
        t(
          {
            fa: 'یک جلسه‌ی کوتاه: جریان مشتری‌تان را نقشه می‌کنیم و می‌گوییم ایران‌روم، اکسورا، بیدار یا یک ساخت اختصاصی — کدام لازم است، چقدر می‌شود و کدام گره‌ی شبکه اول باید باز شود.',
            en: 'One short meeting: we map your customer flow and say whether IranRoom, Exsora, Bidar or a custom build is the answer — what it costs and which knot in the mesh to untie first.',
          },
          locale
        )
      ),
      location: 'home_final',
    }),
  ].join('\n');

  const productListSchema = itemListSchema(products.map((p) => ({
    name: t(p.name, locale),
    url: p.url,
    description: t(p.pitch, locale),
  })));

  return layout(
    {
      locale,
      path: routes.home,
      navKey: 'home',
      pageId: 'home',
      bodyClass: 'is-landing',
      title: t(
        {
          fa: 'ایران اکسپدیا | شبکه‌ی فروش هوش مصنوعی، ایجنت ایجنتیک و سه محصول نرم‌افزاری',
          en: 'IranExpedia | AI sales network, agentic operations and three live software products',
        },
        locale
      ),
      description: t(
        {
          fa: 'ایران اکسپدیا کانال‌های مشتری شما را در یک شبکه جمع می‌کند: واتساپ، دیوار و اینستاگرام روی یک رکورد مشترک، ایجنت هوش مصنوعی و پیگیری خودکار — و سه محصول زنده: ایران‌روم، اکسورا و بیدار.',
          en: 'IranExpedia puts your customer channels on one network: WhatsApp, Divar and Instagram over a shared record, with AI agents and automated follow-up — plus three live products: IranRoom, Exsora and Bidar.',
        },
        locale
      ),
      schema: [organizationSchema(locale), websiteSchema(locale), productListSchema],
      body,
    },
    assets
  );
}
