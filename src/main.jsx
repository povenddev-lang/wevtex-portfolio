import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import { categories } from './projects';
import './styles.css';

const assets = import.meta.env.BASE_URL;
const projectsUrl = `${assets}projects/`;
const onlineStoresUrl = `${assets}projects/online-stores/`;
const contactUrl = `${assets}contact/`;
const navigation = [
  { page: 'home', label: 'Home', href: assets },
  { page: 'projects', label: 'Projects', href: projectsUrl },
  { page: 'about', label: 'About', href: `${assets}about/` },
  { page: 'contact', label: 'Contact', href: contactUrl },
];
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'hello@wevtex.com';
const contactPhone = import.meta.env.VITE_CONTACT_PHONE?.trim() || '+212 783 180 806';
const phoneHref = contactPhone ? `tel:${contactPhone.replace(/[^+\d]/g, '')}` : undefined;
const emailHref = `mailto:${contactEmail}`;
const projectEmailHref = `${emailHref}?subject=Website%20project%20inquiry`;
const socials = [
  { icon: 'instagram', label: 'Instagram', url: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/wevtex/' },
  { icon: 'facebook', label: 'Facebook', url: import.meta.env.VITE_FACEBOOK_URL || 'https://web.facebook.com/WevTex/' },
  { icon: 'linkedin', label: 'LinkedIn', url: import.meta.env.VITE_LINKEDIN_URL },
];
const translations = {
  en: { home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact', getInTouch: 'Get in Touch', exploreProjects: 'Explore Projects', modern: 'Modern Web Solutions', heroTitle: <>Custom Websites<br />for <em>Every Business</em></>, heroDescription: 'We design and build high-quality websites tailored to your goals, from online stores to booking platforms and professional business sites.', projectCategories: 'Project Categories', browse: <>Browse Projects by <em>Website Type</em></>, projectIntro: 'Explore 36 interactive concept websites across four categories. Pick a category and launch a live demo.', modernDesign: 'Modern Design', tailoredSolutions: 'Tailored Solutions', realResults: 'Real Results', haveProject: 'Have a Project in Mind?', buildTogether: 'Let’s build something great together.', footerDescription: 'Custom websites for every business.', startProject: 'Start a Project', backTop: 'Back to top', categories: [['Online Stores', 'E-commerce websites to sell products and grow your business.'], ['Booking & Reservation Sites', 'Websites for hotels, restaurants, and service reservations.'], ['Presentation Websites', 'Professional websites to showcase your brand, services, or company.'], ['Custom Web Solutions', 'Tailored websites with specific features to fit unique business needs.']] },
  fr: { home: 'Accueil', projects: 'Projets', about: 'À propos', contact: 'Contact', getInTouch: 'Nous contacter', exploreProjects: 'Voir les projets', modern: 'Solutions web modernes', heroTitle: <>Des sites web<br />pour <em>chaque entreprise</em></>, heroDescription: 'Nous concevons et développons des sites de qualité adaptés à vos objectifs, des boutiques en ligne aux plateformes de réservation.', projectCategories: 'Catégories de projets', browse: <>Découvrez nos projets par <em>type de site</em></>, projectIntro: 'Explorez 36 sites de démonstration interactifs répartis en quatre catégories.', modernDesign: 'Design moderne', tailoredSolutions: 'Solutions sur mesure', realResults: 'Des résultats concrets', haveProject: 'Un projet en tête ?', buildTogether: 'Construisons quelque chose de remarquable.', footerDescription: 'Des sites web sur mesure pour chaque entreprise.', startProject: 'Démarrer un projet', backTop: 'Retour en haut', categories: [['Boutiques en ligne', 'Des sites e-commerce pour vendre vos produits et développer votre activité.'], ['Sites de réservation', 'Des sites pour les hôtels, restaurants et réservations de services.'], ['Sites de présentation', 'Des sites professionnels pour présenter votre marque et vos services.'], ['Solutions web sur mesure', 'Des sites adaptés aux besoins uniques de votre entreprise.']] },
  ar: { home: 'الرئيسية', projects: 'المشاريع', about: 'من نحن', contact: 'اتصل بنا', getInTouch: 'تواصل معنا', exploreProjects: 'اكتشف المشاريع', modern: 'حلول ويب عصرية', heroTitle: <>مواقع إلكترونية<br />لكل <em>الأعمال</em></>, heroDescription: 'نصمم ونطور مواقع عالية الجودة تناسب أهدافك، من المتاجر الإلكترونية إلى منصات الحجز والمواقع المهنية.', projectCategories: 'فئات المشاريع', browse: <>تصفح المشاريع حسب <em>نوع الموقع</em></>, projectIntro: 'اكتشف 36 موقعًا تجريبية تفاعلية ضمن أربع فئات.', modernDesign: 'تصميم عصري', tailoredSolutions: 'حلول مخصصة', realResults: 'نتائج حقيقية', haveProject: 'لديك مشروع في ذهنك؟', buildTogether: 'لنَبْنِ شيئاً رائعاً معاً.', footerDescription: 'مواقع إلكترونية مخصصة لكل الأعمال.', startProject: 'ابدأ مشروعك', backTop: 'العودة للأعلى', categories: [['متاجر إلكترونية', 'مواقع للتجارة الإلكترونية لبيع المنتجات وتنمية أعمالك.'], ['مواقع الحجز', 'مواقع للفنادق والمطاعم وحجوزات الخدمات.'], ['مواقع تعريفية', 'مواقع احترافية لعرض علامتك التجارية وخدماتك.'], ['حلول ويب مخصصة', 'مواقع مصممة بميزات تناسب احتياجات عملك.']] },
};

const drawings = {
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6" /></>,
  diagonal: <><path d="M6 18 18 6M7 6h11v11" /></>,
  bolt: <path d="m15 2-12 13h8l-2 7 12-13h-8z" />,
  layers: <><path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" /></>,
  bars: <><path d="M2 13h4v7H2zM10 9h4v11h-4zM18 3h4v17h-4z" /></>,
  cart: <><path d="M2 3h3l3.5 13h10.5M6 5h15l-2 8H8M10 8h7m-6 2h5" /><circle cx="10" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></>,
  calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M7 2v5m10-5v5M3 9h18m-13 4h1m3 0h1m3 0h1m-9 4h1" /></>,
  monitor: <><rect x="2" y="3" width="20" height="14" rx="1" /><path d="M3 14h18m-9 3v4m-4 0h8" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  up: <path d="M12 20V4m-6 6 6-6 6 6" />,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  phone: <path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  facebook: <path d="M14 21v-8h3l.5-4H14V7c0-1 .4-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v8" />,
  linkedin: <><path d="M5 9v11m5 0V9m0 5a4 4 0 0 1 8 0v6" /><circle cx="5" cy="4" r="1.25" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z" /></>,
  whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.6A8.5 8.5 0 1 1 20.5 11.7Z" /><path d="M9 7.7c-.4-.3-.8-.2-1.1.1-.5.6-.4 1.5.2 2.6.8 1.6 2.1 2.9 3.7 3.7 1.1.6 2 .7 2.6.2.3-.3.4-.7.1-1.1l-1.4-1-1 .7a6.8 6.8 0 0 1-2.8-2.8l.7-1z" /></>,
};

function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[name]}</svg>;
}

function ContactLinks() {
  return (
    <ul className="contact-links">
      <li>
        {contactPhone ? (
          <a href={phoneHref}><Icon name="phone" /><span>{contactPhone}</span></a>
        ) : (
          <span className="contact-links__pending"><Icon name="phone" /><span>Phone</span></span>
        )}
      </li>
      <li><a href={emailHref}><Icon name="mail" /><span>{contactEmail}</span></a></li>
    </ul>
  );
}

function SocialLinks() {
  return (
    <ul className="social-links" aria-label="Social media">
      {socials.map(({ icon, label, url }) => (
        <li key={icon}>
          {url ? (
            <a href={url} aria-label={label}><Icon name={icon} /></a>
          ) : (
            <span className="social-links__pending" role="img" aria-label={label}><Icon name={icon} /></span>
          )}
        </li>
      ))}
    </ul>
  );
}

function LanguageSwitcher({ language, onChange }) {
  const [open, setOpen] = useState(false);
  const choices = [
    { code: 'ar', label: 'العربية', flag: 'ma' },
    { code: 'en', label: 'English', flag: 'gb' },
  ];
  return (
    <div className="language-switcher" onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); }}>
      <button type="button" className="language-switcher__toggle" aria-label="Choose language" aria-expanded={open} aria-controls="language-menu" onClick={() => setOpen(!open)}><Icon name="globe" /><span className="language-switcher__arrow" aria-hidden="true" /></button>
      <div className="language-switcher__menu" id="language-menu" hidden={!open}>
        {choices.map(({ code, label, flag }) => (
          <button key={code} type="button" className={language === code ? 'is-active' : ''} onClick={() => { onChange(code); setOpen(false); }} aria-pressed={language === code}>
            <img className="language-switcher__flag" src={`https://flagcdn.com/w40/${flag}.png`} width="24" height="18" alt="" /><span lang={code}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Footer({ onProject, onContact, copy }) {
  return (
    <footer className="footer">
      <div className="page-width">
        <div className="footer__grid">
          <div className="footer__intro">
            <a className="brand footer__brand" href={assets} aria-label="Wevtex home">
              <img src={`${assets}images/wevtex-logo-transparent.png`} alt="" width="42" height="42" />
              <span>wevtex</span>
            </a>
            <p>{copy.footerDescription}</p>
            <SocialLinks />
          </div>
          <div className="footer__column">
            <h2>{copy.projects}</h2>
            <ul className="footer__projects">
              {categories.map((category, index) => (
                <li key={category.id}>
                  <a href={categoryUrl(category.id)}>{copy.categories[index][0]}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__column">
            <h2>{copy.contact}</h2>
            <ContactLinks />
            <button type="button" className="button button--lime" onClick={onContact} aria-haspopup="dialog">{copy.startProject} <Icon name="diagonal" /></button>
          </div>
        </div>
        <div className="footer__bottom">
          <small>© {new Date().getFullYear()} Wevtex</small>
          <a href="#home">{copy.backTop} <Icon name="up" /></a>
        </div>
      </div>
    </footer>
  );
}

function CategoryCard({ category, title, description, onOpen }) {
  const content = (
    <>
      <img className="category-card__image" src={`${assets}images/${category.id}.webp`} alt="" width="717" height="453" />
      <span className="category-card__content">
        <span className="category-card__icon"><Icon name={category.icon} /></span>
        <span className="category-card__title">{title}</span>
        <span className="category-card__description">{description}</span>
        <span className="category-card__arrow"><Icon name="arrow" /></span>
      </span>
    </>
  );

  return <a className={`category-card category-card--${category.id}`} href={categoryUrl(category.id)} aria-label={`Browse ${title} projects`}>{content}</a>;
}

function ProjectExamples({ category, onContact }) {
  return (
    <>
      <p className="eyebrow">Example projects</p>
      <h2 id="dialog-title">{category.title}</h2>
      <p className="dialog-intro">{category.description} Explore two portfolio concepts below.</p>
      <img className="project-preview" src={`${assets}images/${category.id}.webp`} alt={category.alt} width="717" height="453" />
      <div className="example-grid">
        {category.examples.map((example) => (
          <article className="example" key={example.name}>
            <p className="example__type">{example.type}</p>
            <h3>{example.name}</h3>
            <p>{example.description}</p>
            <ul>{example.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
        ))}
      </div>
      <button type="button" className="button button--dark dialog-action" onClick={onContact}>Discuss a similar project <Icon name="diagonal" /></button>
    </>
  );
}

function PageIntro({ id, label, title, description }) {
  return (
    <div className="page-intro page-width">
      <p className="eyebrow">{label}</p>
      <h1 id={id}>{title}</h1>
      <p className="page-intro__description">{description}</p>
    </div>
  );
}

function AboutPage() {
  const ar = document.documentElement.lang === 'ar';
  if (ar) return <><PageIntro label="عن ويفتكس" title={<>نطور الويب <em>ليناسب أعمالك.</em></>} description="نحن شركة تطوير ويب نصمم ونبني مواقع مخصصة لتلبية احتياجات أعمالك." /><section className="interior-grid page-width"><div className="interior-card"><h2>ما نبنيه</h2><p>متاجر إلكترونية ومنصات حجز ومواقع للشركات وأدوات ويب مخصصة.</p><a className="button button--outline" href={projectsUrl}>اكتشف المشاريع <Icon name="diagonal" /></a></div><div className="interior-card interior-card--dark"><h2>كيف نعمل</h2><p>نبدأ بفهم أهدافك وجمهورك، ثم نصمم التجربة ونطورها ونختبرها على مختلف الأجهزة.</p><a className="button button--lime" href={contactUrl}>تواصل معنا <Icon name="diagonal" /></a></div></section></>;
  return (
    <>
      <PageIntro label="About Wevtex" title={<>Web development built <em>around your business.</em></>} description="We’re a web development company that designs and builds custom websites around what your business needs to do online." />
      <section className="interior-grid page-width" aria-label="Our work">
        <div className="interior-card">
          <span className="category-card__icon"><Icon name="layers" /></span>
          <h2>What we build</h2>
          <p>Online stores, booking platforms, business websites and custom tools. Each project starts with what your customers need to do, whether that’s finding a product, booking a stay or getting information about your services.</p>
          <a className="button button--outline" href={projectsUrl}>Explore Projects <Icon name="diagonal" /></a>
        </div>
        <div className="interior-card interior-card--dark">
          <span className="category-card__icon"><Icon name="bolt" /></span>
          <h2>How we work</h2>
          <p>We start by getting clear on your goals and audience. From there we design the experience, build it and check how it works across screen sizes before launch.</p>
          <a className="button button--lime" href={contactUrl}>Get in Touch <Icon name="diagonal" /></a>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const ar = document.documentElement.lang === 'ar';
  function submitContact(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${ar ? 'الاسم' : 'Name'}: ${data.get('name')}\n${ar ? 'البريد الإلكتروني' : 'Email'}: ${data.get('email')}\n${ar ? 'الهاتف' : 'Phone'}: ${data.get('phone') || '—'}\n\n${data.get('message')}`;
    window.location.href = `${emailHref}?subject=${encodeURIComponent(ar ? 'استفسار عن مشروع' : 'Website project inquiry')}&body=${encodeURIComponent(body)}`;
  }
  return (
    <>
      <PageIntro label={ar ? 'اتصل بنا' : 'Contact'} title={ar ? <>أخبرنا عن <em>مشروعك.</em></> : <>Tell us about <em>your project.</em></>} description={ar ? 'شاركنا فكرتك واحتياجاتك والموعد الذي تطمح إليه.' : 'Share what you’d like to build, what it needs to do and any timeline you have in mind.'} />
      <div className="interior-grid page-width">
        <section className="interior-card interior-card--dark">
          <span className="category-card__icon"><Icon name="mail" /></span>
          <h2>{ar ? 'تواصل معنا' : 'Get in touch'}</h2>
          <p><a className="interior-contact-link" href={emailHref} dir="ltr">{contactEmail}</a></p>
          <p><a className="interior-contact-link" href={phoneHref} dir="ltr">{contactPhone}</a></p>
          <a className="button button--lime" href="https://wa.me/212783180806" target="_blank" rel="noopener noreferrer">WhatsApp <Icon name="diagonal" /></a>
        </section>
        <section className="interior-card">
          <h2>{ar ? 'أرسل لنا تفاصيل مشروعك' : 'Send us your project details'}</h2>
          <form className="contact-form" onSubmit={submitContact}>
            <label>{ar ? 'الاسم' : 'Name'} <input name="name" autoComplete="name" required /></label>
            <label>{ar ? 'البريد الإلكتروني' : 'Email'} <input name="email" type="email" autoComplete="email" required /></label>
            <label>{ar ? 'الهاتف (اختياري)' : 'Phone (optional)'} <input name="phone" type="tel" autoComplete="tel" /></label>
            <label>{ar ? 'تفاصيل المشروع' : 'Project details'} <textarea name="message" rows="5" required /></label>
            <button className="button button--dark" type="submit">{ar ? 'فتح البريد الإلكتروني' : 'Open email'} <Icon name="diagonal" /></button>
            <p className="contact-form__note">{ar ? 'سيُفتح تطبيق البريد لديك لمراجعة الرسالة وإرسالها.' : 'Your email app will open so you can review and send your message.'}</p>
          </form>
        </section>
      </div>
    </>
  );
}

const demoProjects = [{"id":"tkba","cat":"presentation","name":"The Kickboxing Academy","type":"Sports academy website","headline":"More than kickboxing.","photo":"1517836357463-d25dfeac3438","color":"#df1e26","url":"https://www.tkba.co.uk/"},{"id":"cmpf","cat":"presentation","name":"CMPF","type":"Business website","headline":"Services funéraires et assistance.","photo":"1486406146926-c627a92ad1ab","color":"#22518c","url":"https://cmpf.ma/"},{"id":"dentica-booking","cat":"booking-reservation","name":"Dentica","type":"Dental appointments","headline":"Your smile, our passion & expertise.","photo":"1606811971618-4486d14f3f99","color":"#326bff","url":"https://dentist-project-three.vercel.app/"},{"id":"dentica-presentation","cat":"presentation","name":"Dentica","type":"Dental clinic website","headline":"Your smile, our passion & expertise.","photo":"1606811971618-4486d14f3f99","color":"#326bff","url":"https://dentist-project-three.vercel.app/"},{"id":"farah-photography","cat":"presentation","name":"Farah Photography","type":"Photography portfolio","headline":"Capturer les moments précieux de la vie.","photo":"1516035069371-29a1b244cc32","color":"#e77f68","url":"https://photographystudio-snowy.vercel.app/"},{"id":"scent-corner","cat":"online-stores","name":"Scent Corner","type":"Perfume store","headline":"Découvrez la parfumerie de luxe.","photo":"1541643600914-78b084683601","color":"#b59959","url":"https://scent-corner-parfume.vercel.app/"},{"id":"m2-booking","cat":"booking-reservation","name":"M2 Maroc","type":"Real estate website","headline":"Trouvez le bien immobilier de vos rêves.","photo":"1560518883-ce09059eeffa","color":"#20a4c3","url":"https://m2maroc.vercel.app/"},{"id":"m2-presentation","cat":"presentation","name":"M2 Maroc","type":"Real estate website","headline":"Trouvez le bien immobilier de vos rêves.","photo":"1560518883-ce09059eeffa","color":"#20a4c3","url":"https://m2maroc.vercel.app/"},{"id":"floussy","cat":"custom-solutions","name":"Floussy","type":"Financial dashboard","headline":"Master your money.","photo":"1554224155-6726b3ff858f","color":"#655ee0","url":"https://floussy-five.vercel.app/"},{"id":"raiide-booking","cat":"booking-reservation","name":"RAIIDE Media","type":"Creative agency","headline":"We help brands grow online.","photo":"1558655146-d09347e92766","color":"#d50050","url":"https://raiide-media.vercel.app/home2"},{"id":"raiide-presentation","cat":"presentation","name":"RAIIDE Media","type":"Creative agency","headline":"We help brands grow online.","photo":"1558655146-d09347e92766","color":"#d50050","url":"https://raiide-media.vercel.app/home2"},{"id":"emas-booking","cat":"booking-reservation","name":"EMAS","type":"Cleaning services","headline":"Service de nettoyage professionnel.","photo":"1581578731548-c64695cc6952","color":"#1673b4","url":"https://emas.ma/"},{"id":"emas-presentation","cat":"presentation","name":"EMAS","type":"Business website","headline":"Service de nettoyage professionnel.","photo":"1581578731548-c64695cc6952","color":"#1673b4","url":"https://emas.ma/"},{"id":"foores","cat":"online-stores","name":"Foores Restaurant","type":"Restaurant reservations","headline":"Délicieuse cuisine pour chaque moment.","photo":"1517248135467-4c7edcad34c4","color":"#8f3358","url":"https://restaurant2-azure.vercel.app/"},{"id":"koffee-kuento","cat":"presentation","name":"Koffee Kuento","type":"Restaurant website","headline":"Le brunch qui tient ses promesses.","photo":"1501339847302-ac426a4a7cbb","color":"#a9764c","url":"https://koffee-kuento-seven.vercel.app/"},{"id":"biougnach","cat":"online-stores","name":"Biougnach","type":"Electronics & appliances","headline":"Électroménager et technologie.","photo":"1550009158-9ebf69173e03","color":"#2175bf","url":"https://www.biougnach.ma/"},{"id":"jpm","cat":"online-stores","name":"JPM","type":"Electronics store","headline":"Ordinateurs, smartphones et accessoires.","photo":"1498049794561-7780e7231661","color":"#1768e8","url":"https://jpm.ma/"},{"id":"epoptique","cat":"online-stores","name":"EPOPTIQUE","type":"Eyewear store","headline":"Votre vision, notre passion.","photo":"1511499767150-a48a237f0083","color":"#694c86","url":"https://epoptique.ma/"},{"id":"affect-cosmetics","cat":"online-stores","name":"Affect Cosmetics","type":"Beauty store","headline":"Une peau éclatante. Une vraie confiance.","photo":"1608248543803-ba4f8c70ae0b","color":"#a45e72","url":"https://affect-cosmetics.vercel.app/"},{"id":"modeva","cat":"online-stores","name":"Modeva","type":"Fashion store","headline":"Wear your own story.","photo":"1529139574466-a303027c1d8b","color":"#ba583f"},{"id":"pureglow","cat":"online-stores","name":"PureGlow","type":"Beauty store","headline":"Make room for your glow.","photo":"1608248543803-ba4f8c70ae0b","color":"#a45878"},{"id":"casaliving","cat":"online-stores","name":"CasaLiving","type":"Home & lifestyle","headline":"Live beautifully, every day.","photo":"1600210492486-724fe5c67fb0","color":"#886a42"},{"id":"azure-retreat","cat":"booking-reservation","name":"Azure Retreat","type":"Hotel reservations","headline":"Somewhere to slow down.","photo":"1566073771259-6a8506099945","color":"#177c81"},{"id":"maison-table","cat":"booking-reservation","name":"Maison Table","type":"Restaurant reservations","headline":"Good food. Better company.","photo":"1517248135467-4c7edcad34c4","color":"#b98c4a"},{"id":"northline","cat":"presentation","name":"Northline Consulting","type":"Corporate website","headline":"Clarity changes everything.","photo":"1521737711867-e3b97375f902","color":"#2459db"},{"id":"forma","cat":"presentation","name":"Forma Architecture","type":"Studio portfolio","headline":"Space, shaped with intention.","photo":"1486406146926-c627a92ad1ab","color":"#a16445"},{"id":"pulse","cat":"custom-solutions","name":"Pulse Analytics","type":"Reporting dashboard","headline":"Understand your numbers.","photo":"1551288049-bebda4e38f71","color":"#8258ff"},{"id":"trackline","cat":"custom-solutions","name":"Trackline Portal","type":"Client portal","headline":"Every project, on track.","photo":"1454165804606-c3d57bc86b40","color":"#197d69"},{"id":"solecraft","cat":"online-stores","name":"Solecraft","type":"Sneaker store","headline":"Move without limits.","photo":"1542291026-7eec264c27ff","color":"#e45126"},{"id":"roast-and-co","cat":"online-stores","name":"Roast & Co","type":"Specialty coffee","headline":"Better mornings begin here.","photo":"1447933601403-0c6688de566e","color":"#986140"},{"id":"tempo","cat":"online-stores","name":"Tempo","type":"Sports equipment","headline":"Built for your next move.","photo":"1517836357463-d25dfeac3438","color":"#1964be"},{"id":"lumiere","cat":"online-stores","name":"Lumière","type":"Jewelry store","headline":"Small details. Lasting beauty.","photo":"1515562141207-7a88fb7ce338","color":"#a17a39"},{"id":"leaf-and-root","cat":"online-stores","name":"Leaf & Root","type":"Plant shop","headline":"Bring the outside in.","photo":"1416879595882-3373a0480b5b","color":"#537b45"},{"id":"paperfolk","cat":"online-stores","name":"Paperfolk","type":"Stationery store","headline":"Make space for ideas.","photo":"1455390582262-044cdead277a","color":"#8c62ac"},{"id":"velvet-spa","cat":"booking-reservation","name":"Velvet Spa","type":"Spa appointments","headline":"A moment just for you.","photo":"1540555700478-4be289fbecef","color":"#a27483"},{"id":"studio-cut","cat":"booking-reservation","name":"Studio Cut","type":"Barber appointments","headline":"Precision in every detail.","photo":"1503951914875-452162b0f3f1","color":"#b18143"},{"id":"atlas-escape","cat":"booking-reservation","name":"Atlas Escape","type":"Travel experiences","headline":"Go beyond the ordinary.","photo":"1464822759023-fed622ff2c3b","color":"#c77a32"},{"id":"flow-yoga","cat":"booking-reservation","name":"Flow Yoga","type":"Yoga class booking","headline":"Find your own rhythm.","photo":"1544367567-0f2fcb009e0b","color":"#7b8f73"},{"id":"driveaway","cat":"booking-reservation","name":"Driveaway","type":"Car rental reservations","headline":"The road is yours.","photo":"1492144534655-ae79c964c9d7","color":"#246bca"},{"id":"frame-session","cat":"booking-reservation","name":"Frame Session","type":"Photography appointments","headline":"Capture what matters.","photo":"1516035069371-29a1b244cc32","color":"#8c5e45"},{"id":"court-club","cat":"booking-reservation","name":"Court Club","type":"Sports court booking","headline":"Make time to play.","photo":"1595435934249-5df7ed86e1c0","color":"#357c57"},{"id":"motive","cat":"presentation","name":"Motive Studio","type":"Creative agency","headline":"Ideas with impact.","photo":"1558655146-d09347e92766","color":"#ee593d"},{"id":"evergreen","cat":"presentation","name":"Evergreen Energy","type":"Renewable energy company","headline":"Power a better tomorrow.","photo":"1473341304170-971dccb5ac1e","color":"#21865f"},{"id":"lexora","cat":"presentation","name":"Lexora","type":"Legal practice","headline":"Confidence through clarity.","photo":"1589829545856-d10d557cf95f","color":"#a48452"},{"id":"bloom-academy","cat":"presentation","name":"Bloom Academy","type":"Education center","headline":"Learn today. Lead tomorrow.","photo":"1503676260728-1c00da094a0b","color":"#e68a25"},{"id":"terra-build","cat":"presentation","name":"Terra Build","type":"Construction company","headline":"Building with purpose.","photo":"1541888946425-d81bb19240f5","color":"#c46f28"},{"id":"olive-dental","cat":"presentation","name":"Olive Dental","type":"Dental practice","headline":"A brighter everyday smile.","photo":"1606811971618-4486d14f3f99","color":"#239d9b"},{"id":"horizon-realty","cat":"presentation","name":"Horizon Realty","type":"Real estate agency","headline":"Find your next chapter.","photo":"1560518883-ce09059eeffa","color":"#976d44"},{"id":"stockroom","cat":"custom-solutions","name":"Stockroom","type":"Inventory manager","headline":"Know what is in stock.","photo":"1586528116311-ad8dd3c8310d","color":"#2a75aa"},{"id":"invoice-flow","cat":"custom-solutions","name":"Invoice Flow","type":"Invoice tracker","headline":"Stay on top of every invoice.","photo":"1554224155-6726b3ff858f","color":"#5d54cf"},{"id":"leadnest","cat":"custom-solutions","name":"Leadnest","type":"CRM workspace","headline":"Turn conversations into progress.","photo":"1553877522-43269d4ea984","color":"#c56849"},{"id":"taskgrid","cat":"custom-solutions","name":"Taskgrid","type":"Team task manager","headline":"Work together, clearly.","photo":"1522071820081-009f0129c71c","color":"#347c68"},{"id":"shiftboard","cat":"custom-solutions","name":"Shiftboard","type":"Staff scheduling","headline":"Make every shift count.","photo":"1506784983877-45594efa4cbe","color":"#3d70b4"},{"id":"supportdesk","cat":"custom-solutions","name":"Supportdesk","type":"Support ticket manager","headline":"Resolve requests with confidence.","photo":"1556761175-b413da4baf72","color":"#ac6b24"},{"id":"eventpilot","cat":"custom-solutions","name":"Eventpilot","type":"Event planning workspace","headline":"Bring every detail together.","photo":"1511578314322-379afb476865","color":"#aa528b"}];
const categoryUrl = id => id === 'online-stores' ? onlineStoresUrl : `${onlineStoresUrl}?category=${encodeURIComponent(id)}`;
const demoUrl = id => `${assets}demos/index.html?project=${encodeURIComponent(id)}`;
function DemoGallery({categoryId}) {
 const ar = document.documentElement.lang === 'ar';
 const labels={ 'online-stores':['Collection','Shop now'], 'booking-reservation':['Experiences','Book now'],presentation:['Selected work','Discover'], 'custom-solutions':['Workspace','Overview'] };
 return <div className="live-project-grid">{demoProjects.filter(p=>p.cat===categoryId && p.url).map((p,i)=><article className="live-project" key={p.id} style={{'--project-accent':p.color}} data-kind={p.cat} data-variant={i%3}>
 <div className="live-project__body"><span className="live-project__index">CONCEPT / {String(i+1).padStart(2,'0')}</span><h3 dir="auto">{p.name}</h3><p className="live-project__type">{ar ? ({'online-stores':'متجر إلكتروني','booking-reservation':'موقع حجز','presentation':'موقع تعريفي','custom-solutions':'حل ويب مخصص'}[p.cat]) : p.type}</p><p className="live-project__tagline">{ar ? 'اكتشف الموقع وتفاصيل المشروع.' : p.headline}</p><a className="live-project__cta" href={p.url || demoUrl(p.id)}>{ar ? 'عرض المشروع' : 'View Project'} <Icon name="diagonal"/></a></div>
 <a className="live-project__mockup" href={p.url || demoUrl(p.id)} aria-label={`Open ${p.name} demo`}><img className="live-project__cover" src={p.id === 'tkba' ? `${assets}images/tkba.png` : p.id === 'cmpf' ? `${assets}images/cmpf.png` : p.id.startsWith('dentica-') ? `${assets}images/dentica.png` : p.id === 'farah-photography' ? `${assets}images/farah.png` : p.id === 'emas-booking' ? `${assets}images/emas.png` : p.id === 'scent-corner' ? `${assets}images/scent-corner.png` : p.id.startsWith('m2-') ? `${assets}images/m2maroc.png` : p.id === 'floussy' ? `${assets}images/floussy.png` : p.id.startsWith('raiide-') ? `${assets}images/raiide.png` : p.id === 'foores' ? `${assets}images/foores.png` : p.id === 'koffee-kuento' ? `${assets}images/koffee-kuento.png` : p.id === 'biougnach' ? `${assets}images/biougnach.png` : p.id === 'jpm' ? `${assets}images/jpm.png` : p.id === 'epoptique' ? `${assets}images/epoptique.png` : p.id === 'affect-cosmetics' ? `${assets}images/affect-cosmetics.png` : `https://images.unsplash.com/photo-${p.photo}?auto=format&fit=crop&w=900&q=85`} alt="" loading="lazy" onError={e=>{if(e.currentTarget.dataset.fallback)return;e.currentTarget.dataset.fallback='1';e.currentTarget.src=`${assets}images/${p.cat}.webp`;}}/></a>
 </article>)}</div>;
}
function CategoryShowcase({category}) {
 const isPresentation = category.id === 'presentation';
 const isBooking = category.id === 'booking-reservation';
 const isCustom = category.id === 'custom-solutions';
 if (document.documentElement.lang === 'ar') return <section className="store-showcase category-showcase category-showcase--presentation"><div className="store-showcase__hero page-width"><div className="store-showcase__copy"><p className="eyebrow hero__eyebrow">معرض المشاريع</p><h1>{translations.ar.categories[categories.findIndex(c => c.id === category.id)][0]}<br/><em>مشاريع الويب</em></h1><p>{translations.ar.categories[categories.findIndex(c => c.id === category.id)][1]}</p><div className="store-showcase__actions"><a className="button button--dark" href="#featured-projects">عرض المشاريع <Icon name="diagonal"/></a><a className="text-link" href="#store-process">طريقة عملنا <Icon name="diagonal"/></a></div></div><div className="store-showcase__visual"><img className="store-reference-hero" src={isPresentation ? `${assets}images/presentation-hero.png` : isBooking ? `${assets}images/booking-hero.png` : isCustom ? `${assets}images/custom-hero.png` : `${assets}images/store-hero.webp`} alt=""/></div></div><section className="featured-projects page-width" id="featured-projects"><div className="featured-projects__heading"><h2>مشاريع مختارة</h2><a className="text-link" href={projectsUrl}>جميع المشاريع <Icon name="diagonal"/></a></div><div className="featured-projects__line"/><DemoGallery categoryId={category.id}/></section><StoreProcess /></section>;
 return <section className={`store-showcase category-showcase${isPresentation || isBooking || isCustom ? ' category-showcase--presentation' : ''}`}><div className="store-showcase__hero page-width"><div className="store-showcase__copy"><p className="eyebrow hero__eyebrow">Project Showcase</p><h1>{isPresentation ? 'Presentation Website' : isBooking ? 'Booking &' : isCustom ? 'Custom Web Solutions' : category.title}<br/><em>{isPresentation ? 'Projects' : isBooking ? 'Reservation Sites' : 'Web Projects'}</em></h1><p>{isPresentation ? 'Elegant websites created to present companies, services, portfolios, and brands clearly and professionally.' : isBooking ? 'Wevtex builds elegant booking and reservation websites for hotels, restaurants, hospitality brands, wellness businesses, and service-based companies, focused on smooth user experience, trust, and conversions.' : isCustom ? 'Tailored web solutions designed around your unique business needs, from custom platforms and complex systems to scalable, feature-rich applications.' : category.description}</p><div className="store-showcase__actions"><a className="button button--dark" href="#featured-projects">View Projects <Icon name="diagonal"/></a><a className="text-link" href={isPresentation || isBooking || isCustom ? '#store-process' : projectsUrl}>{isPresentation || isBooking || isCustom ? 'Our Process' : 'All categories'} <Icon name="diagonal"/></a></div></div><div className="store-showcase__visual"><img className="store-reference-hero" src={isPresentation ? `${assets}images/presentation-hero.png` : isBooking ? `${assets}images/booking-hero.png` : isCustom ? `${assets}images/custom-hero.png` : `${assets}images/${category.id}.webp`} alt={category.alt}/></div></div><section className="featured-projects page-width" id="featured-projects"><div className="featured-projects__heading"><h2>Featured Projects</h2><a className="text-link" href={projectsUrl}>View All Projects <Icon name="diagonal"/></a></div><div className="featured-projects__line"/><p className="featured-projects__description">Explore interactive concept websites by Wevtex.</p><DemoGallery categoryId={category.id}/></section><StoreProcess /></section>;
}
function ProjectGalleryStyles(){return <style>{`.live-project-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;width:100%;margin:0;padding:12px 0 32px;box-sizing:border-box}.live-project-grid .live-project{box-sizing:border-box;position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr);align-items:center;width:100%;max-width:100%;min-width:0;min-height:240px;margin:0;padding:0;aspect-ratio:auto;border:1px solid #d9cfc4;border-radius:18px;overflow:hidden;background:radial-gradient(ellipse at 95% 75%,color-mix(in srgb,var(--project-accent) 22%,#f0e5da),transparent 72%),linear-gradient(145deg,#fff9f3,#efe4d8);container-type:inline-size}.live-project:after{content:'';position:absolute;inset:auto -15% -30% 40%;height:75%;background:color-mix(in srgb,var(--project-accent) 14%,transparent);border-radius:50%;z-index:-1;transform:rotate(-22deg)}.live-project[data-variant="1"]{background:linear-gradient(120deg,#fff9f5,color-mix(in srgb,var(--project-accent) 19%,#f9f0e8))}.live-project[data-variant="2"]{background:radial-gradient(ellipse at 90% 25%,color-mix(in srgb,var(--project-accent) 25%,#fff),transparent 70%),#f3eae0}.live-project__body{min-width:0;padding:20px 2px 20px 18px;z-index:2}.live-project__index{display:block;color:#61564d;font:600 9px/1.2 system-ui,sans-serif;letter-spacing:.12em;margin-bottom:12px}.live-project__body h3{font:600 clamp(19px,6cqw,30px)/1.05 Georgia,serif;letter-spacing:-.055em;margin:0 0 7px;overflow-wrap:anywhere;color:#151515}.live-project__type{font:600 9px/1.3 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.075em;color:#4d453d;margin:0 0 14px}.live-project__tagline{font:500 clamp(14px,4.1cqw,20px)/1.2 Georgia,serif;color:#24201d;margin:0 0 17px;overflow-wrap:anywhere}.live-project__cta{display:inline-flex;align-items:center;gap:4px;border-radius:40px;padding:9px 11px;background:#171915;color:#fff;text-decoration:none;font:700 11px/1.2 system-ui,sans-serif;white-space:nowrap;max-width:100%}.live-project__cta .icon{width:12px;height:12px;flex:none;color:#b4df45}.live-project__mockup{display:flex;align-items:center;justify-content:center;min-width:0;width:100%;max-width:100%;padding:12px 12px 12px 7px;box-sizing:border-box;text-decoration:none;overflow:hidden}.live-project__laptop{box-sizing:border-box;width:91%;max-width:100%;min-width:0;filter:drop-shadow(0 11px 6px #28201a35);transform:rotate(-3deg);transition:transform .25s}.live-project:hover .live-project__laptop{transform:rotate(0)}.live-project__screen{box-sizing:border-box;width:100%;min-width:0;border:4px solid #252525;border-bottom-width:6px;border-radius:7px 7px 2px 2px;overflow:hidden;background:#fff;aspect-ratio:1.45;display:flex;flex-direction:column}.live-project__mini-nav{display:flex;justify-content:space-between;align-items:center;gap:3px;padding:4px;color:#171717;background:#fff;font-size:4px;white-space:nowrap;overflow:hidden;min-width:0}.live-project__mini-nav b{font:700 7px Georgia,serif;overflow:hidden;text-overflow:ellipsis}.live-project__mini-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);flex:1;min-height:0;overflow:hidden;background:color-mix(in srgb,var(--project-accent) 12%,#fff)}.live-project__mini-hero>div{grid-column:1;grid-row:1;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:5px;gap:5px;color:#161616;min-width:0;overflow:hidden}.live-project__mini-hero strong{font:600 clamp(7px,2.5cqw,12px)/1.05 Georgia,serif;overflow-wrap:anywhere}.live-project__mini-hero small{font-size:5px;border-radius:20px;background:var(--project-accent);color:white;padding:3px}.live-project__mini-hero img{grid-column:2;grid-row:1;width:100%;height:100%;min-width:0;min-height:0;object-fit:cover;display:block}.live-project[data-variant="1"] .live-project__mini-hero{position:relative;display:block}.live-project[data-variant="1"] .live-project__mini-hero img{position:absolute;inset:0;filter:brightness(.65)}.live-project[data-variant="1"] .live-project__mini-hero>div{position:absolute;inset:0;z-index:1;color:white;padding:10px}.live-project[data-variant="2"] .live-project__mini-hero img{grid-column:1}.live-project[data-variant="2"] .live-project__mini-hero>div{grid-column:2}.live-project__mini-bottom{display:flex;gap:3px;padding:5px;background:#fff;min-height:12px}.live-project__mini-bottom i{height:6px;flex:1;background:color-mix(in srgb,var(--project-accent) 20%,#fff);border-radius:2px}.live-project__base{height:7px;width:108%;margin-left:-4%;background:linear-gradient(#dedede,#888 55%,#333);border-radius:1px 1px 60% 60%}.live-project__cta:focus-visible,.live-project__mockup:focus-visible{outline:2px solid #222;outline-offset:-2px}@media(max-width:1100px){.live-project-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){.live-project-grid{grid-template-columns:minmax(0,1fr);gap:16px}.live-project-grid .live-project{min-height:210px}}`}</style>;}

function StoreProjectCard({ name, type, title, image }) {
  return (
    <article className="store-project-card">
      <div>
        <p className="store-project-card__brand">{name}</p>
        <p className="store-project-card__type">{type}</p>
        <h3>{title}</h3>
        <a className="button button--lime" href={contactUrl}>View Project <Icon name="diagonal" /></a>
      </div>
      <img src={`${assets}images/${image}`} alt="" width="717" height="453" />
    </article>
  );
}

function StoreProcess() {
  if (document.documentElement.lang === 'ar') return <section className="store-process page-width" id="store-process"><div className="store-process__intro"><p className="eyebrow">كيف نعمل</p><h2>طريقة عملنا</h2><p>من فكرتك الأولى إلى موقع جاهز لعملائك.</p></div><div className="store-process__steps"><article><h3>نكتشف</h3><p>نتعرف على علامتك وجمهورك وأهدافك.</p></article><article><h3>نصمم</h3><p>نصمم تجربة تناسب احتياجات عملائك.</p></article><article><h3>نطور ونختبر</h3><p>نطور موقعك ونختبره على مختلف الأجهزة.</p></article></div></section>;
  return (      <section className="store-process page-width" id="store-process" aria-labelledby="store-process-title">
        <div className="store-process__intro">
          <p className="eyebrow">How we work</p>
          <h2 id="store-process-title">Our Process</h2>
          <p>From your first idea to a website ready for your customers.</p>
        </div>
        <div className="store-process__steps">
          <article><h3>Discover</h3><p>We get to know your brand, audience and goals.</p></article>
          <article><h3>Design</h3><p>We shape an experience around your customers.</p></article>
          <article><h3>Build &amp; test</h3><p>We build your website and check the experience across devices.</p></article>
        </div>
      </section>); }

function OnlineStoresPage() {
  if (document.documentElement.lang === 'ar') return <CategoryShowcase category={categories[0]} />;
  return (
    <section className="store-showcase">
      <div className="store-showcase__hero page-width">
        <div className="store-showcase__copy">
          <p className="eyebrow hero__eyebrow">Project Showcase</p>
          <h1>Online Store<br /><em>Web Projects</em></h1>
          <p>We build high-converting, elegant online stores for different brands and products — from fashion and beauty to home, lifestyle, and beyond.</p>
          <div className="store-showcase__actions">
            <a className="button button--dark" href="#featured-projects">View Projects <Icon name="diagonal" /></a>
            <a className="text-link" href="#store-process">Our Process <Icon name="diagonal" /></a>
          </div>
        </div>
        <div className="store-showcase__visual" aria-hidden="true">
          <img className="store-reference-hero" src={`${assets}images/store-hero.webp`} alt="" width="996" height="552" fetchPriority="high" />
        </div>
      </div>
      <section className="featured-projects page-width" id="featured-projects">
        <div className="featured-projects__heading">
          <h2>Featured Projects</h2>
          <a className="text-link" href={projectsUrl}>View All Projects <Icon name="diagonal" /></a>
        </div>
        <div className="featured-projects__line" />
        <DemoGallery categoryId="online-stores" />
      </section>
      <StoreProcess />
    </section>
  );
}

function App({ page }) {
  const selectedCategory = categories.find(c => c.id === new URLSearchParams(window.location.search).get('category')) || categories[0];
  const [panel, setPanel] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('wevtex-language');
    return savedLanguage === 'en' ? 'en' : 'ar';
  });
  const copy = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('wevtex-language', language);
  }, [language]);

  useEffect(() => {
    const element = dialog.current;
    if (panel) {
      if (!element.open) element.showModal();
      element.scrollTop = 0;
      closeButton.current.focus();
      document.body.classList.add('dialog-open');
    } else if (element.open) {
      element.close();
      opener.current?.focus();
    }
    return () => document.body.classList.remove('dialog-open');
  }, [panel]);

  function openPanel(nextPanel, event) {
    if (!panel) opener.current = event.currentTarget;
    setPanel(nextPanel);
  }

  return (
    <div className={`site${page === 'online-stores' ? ' site--store-reference' : ''}`} id="home">
      <header className="site-header">
        <div className="top-bar">
          <div className="page-width top-bar__inner">
            <ContactLinks />
            <div className="top-bar__tools"><SocialLinks /></div>
          </div>
        </div>
        <div className="header page-width">
          <a className="brand" href={assets} aria-label="Wevtex home">
            <img src={`${assets}images/wevtex-logo-transparent.png`} alt="" width="42" height="42" />
            <span>wevtex</span>
          </a>
          <nav id="main-navigation" className={`nav${menuOpen ? ' nav--open' : ''}`} aria-label="Main navigation">
            {navigation.map(({ page: destination, href }) => (
              destination === 'projects' ? (
                <div className="nav-projects" key={destination} onKeyDown={(event) => { if (event.key === 'Escape') setProjectsOpen(false); }}>
                  <button type="button" className="nav-projects__toggle" aria-expanded={projectsOpen} aria-controls="projects-menu" aria-current={page === 'projects' || page === 'online-stores' ? 'page' : undefined} onClick={() => setProjectsOpen(!projectsOpen)}>
                    {copy.projects}<span aria-hidden="true" className="nav-projects__chevron" />
                  </button>
                  <div id="projects-menu" className="nav-projects__menu" hidden={!projectsOpen}>
                    {categories.map((category, index) => <a key={category.id} href={categoryUrl(category.id)}>{copy.categories[index][0]}</a>)}
                    <a href={projectsUrl}>{language === 'ar' ? 'جميع المشاريع' : language === 'fr' ? 'Tous les projets' : 'All Projects'}</a>
                  </div>
                </div>
              ) : <a key={destination} href={href} aria-current={destination === page ? 'page' : undefined}>{copy[destination]}</a>
            ))}
          </nav>
          <LanguageSwitcher language={language} onChange={setLanguage} />
          <a className="button button--dark header__cta" href={contactUrl}>
            {copy.getInTouch} <Icon name="diagonal" />
          </a>
          <button type="button" className="menu-toggle" aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main className={page === 'home' ? undefined : 'interior'}>
        {page === 'about' && <><AboutPage /><section className="about-extra page-width"><p className="eyebrow">{language === 'ar' ? 'من الفكرة إلى الإطلاق' : 'From idea to launch'}</p><h2>{language === 'ar' ? 'موقع يخدم أهدافك' : 'A website built around your goals'}</h2><div className="about-extra__grid"><article><h3>{language === 'ar' ? 'نفهم احتياجاتك' : 'Understand your needs'}</h3><p>{language === 'ar' ? 'نبدأ بالتعرف على نشاطك وجمهورك والنتائج التي تريد تحقيقها.' : 'We begin by learning about your business, your audience and what you want your website to achieve.'}</p></article><article><h3>{language === 'ar' ? 'نصمم تجربة واضحة' : 'Design a clear experience'}</h3><p>{language === 'ar' ? 'نرتب المحتوى والميزات لتسهيل وصول العملاء إلى ما يحتاجونه.' : 'We organize content and features so customers can find what they need and take the next step.'}</p></article><article><h3>{language === 'ar' ? 'نطور ونختبر' : 'Build and test'}</h3><p>{language === 'ar' ? 'نطور الموقع ونراجع تجربته على الشاشات المختلفة قبل إطلاقه.' : 'We build your site and check the experience across screen sizes before launch.'}</p></article></div></section></>}
        {page === 'contact' && <ContactPage />}
        {page === 'online-stores' && <><ProjectGalleryStyles />{selectedCategory.id === 'online-stores' ? <OnlineStoresPage /> : <CategoryShowcase category={selectedCategory} />}</>}
        {page === 'home' && (
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__art" aria-hidden="true">
            <img src={`${assets}images/home-hero-new.png`} width="1752" height="897" alt="" fetchPriority="high" />
          </div>
          <div className="page-width hero__inner">
            <div className="hero__copy">
              <p className="eyebrow hero__eyebrow">{copy.modern}</p>
              <h1 id="hero-title">{copy.heroTitle}</h1>
              <p className="hero__description">{copy.heroDescription}</p>
              <div className="hero__actions">
                <a className="button button--dark hero__primary" href="#projects">{copy.exploreProjects} <Icon name="diagonal" /></a>
                <a className="button button--outline" href={contactUrl}>{copy.getInTouch}</a>
              </div>
              <ul className="hero__features">
                <li><Icon name="bolt" /> {copy.modernDesign}</li>
                <li><Icon name="layers" /> {copy.tailoredSolutions}</li>
                <li><Icon name="bars" /> {copy.realResults}</li>
              </ul>
            </div>
          </div>
        </section>
        )}

        {page === 'projects' && (
          <>
            <PageIntro label={copy.projects} title={language === 'ar' ? <>جميع <em>المشاريع</em></> : <>All <em>Projects</em></>} description={language === 'ar' ? 'اكتشف مشاريعنا في جميع فئات المواقع.' : 'Explore our projects across all website categories.'} />
            <ProjectGalleryStyles />
            <div className="all-projects page-width">
              {categories.map((category, index) => (
                <section className="all-projects__section" key={category.id} aria-labelledby={`all-${category.id}`}>
                  <h2 id={`all-${category.id}`}>{copy.categories[index][0]}</h2>
                  <DemoGallery categoryId={category.id} />
                </section>
              ))}
            </div>
          </>
        )}
        {page === 'home' && (
        <>
        <section className="projects" id="projects" aria-labelledby="projects-title">
          {page === 'home' && (
            <div className="projects__heading">
              <p className="eyebrow">{copy.projectCategories}</p>
              <h2 id="projects-title">{copy.browse}</h2>
            </div>
          )}
          <div className="category-grid">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} title={copy.categories[index][0]} description={copy.categories[index][1]} onOpen={(event) => openPanel(category, event)} />
            ))}
          </div>
        </section>

        <section className="contact" aria-labelledby="contact-title">
          <div className="contact__banner">
            <div className="contact__mark"><img src={`${assets}images/wevtex-logo-transparent.png`} alt="" width="60" height="65" /></div>
            <div className="contact__copy">
              <h2 id="contact-title">{copy.haveProject}</h2>
              <p>{copy.buildTogether}</p>
            </div>
            <button type="button" className="button button--lime" onClick={(event) => openPanel('contact', event)} aria-haspopup="dialog">
              {copy.getInTouch} <Icon name="diagonal" />
            </button>
          </div>
        </section>
        </>
        )}
      </main>
      <Footer copy={copy} onProject={openPanel} onContact={(event) => openPanel('contact', event)} />
      <div className="floating-contact" aria-label="Contact options">
        <a className="floating-contact__email" href={emailHref} aria-label="Email Wevtex" title="Email Wevtex"><Icon name="mail" /></a>
        <a className="floating-contact__whatsapp" href="https://wa.me/212783180806" target="_blank" rel="noopener noreferrer" aria-label="Contact Wevtex on WhatsApp" title="WhatsApp"><Icon name="whatsapp" /></a>
      </div>

      <dialog ref={dialog} className="dialog" aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); setPanel(null); }} onClick={(event) => { if (event.target === event.currentTarget) setPanel(null); }}>
        <div className="dialog__surface">
          <button type="button" ref={closeButton} className="dialog__close" onClick={() => setPanel(null)} aria-label="Close"><Icon name="close" /></button>
          {panel === 'contact' && (
            <>
              <p className="eyebrow">{copy.getInTouch}</p>
              <h2 id="dialog-title">{language === 'ar' ? 'أخبرنا عن مشروعك' : 'Tell us about your project'}</h2>
              <p className="dialog-intro">{language === 'ar' ? 'شاركنا فكرتك وأهدافك والجدول الزمني الذي تطمح إليه.' : 'Share what you’d like to build, your goals and any timeline you have in mind.'}</p>
              <a className="button button--dark dialog-action" href={projectEmailHref}>{language === 'ar' ? 'راسل ويفتكس' : 'Email Wevtex'} <Icon name="diagonal" /></a>
            </>
          )}
          {typeof panel === 'object' && panel && <ProjectExamples category={panel} onContact={() => setPanel('contact')} />}
        </div>
      </dialog>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App page={document.body.dataset.page || 'home'} />);
