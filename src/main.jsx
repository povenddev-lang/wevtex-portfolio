import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope/wght.css';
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
const contactPhone = import.meta.env.VITE_CONTACT_PHONE?.trim();
const phoneHref = contactPhone ? `tel:${contactPhone.replace(/[^+\d]/g, '')}` : undefined;
const emailHref = `mailto:${contactEmail}`;
const projectEmailHref = `${emailHref}?subject=Website%20project%20inquiry`;
const socials = [
  { icon: 'instagram', label: 'Instagram', url: import.meta.env.VITE_INSTAGRAM_URL },
  { icon: 'facebook', label: 'Facebook', url: import.meta.env.VITE_FACEBOOK_URL },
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
  return <div className="language-switcher" aria-label="Language selector"><Icon name="globe" />{['en', 'fr', 'ar'].map((code) => <button key={code} type="button" className={language === code ? 'is-active' : ''} onClick={() => onChange(code)} aria-pressed={language === code}>{code === 'en' ? 'EN' : code === 'fr' ? 'FR' : 'ع'}</button>)}</div>;
}

function Footer({ onProject, onContact, copy }) {
  return (
    <footer className="footer">
      <div className="page-width">
        <div className="footer__grid">
          <div className="footer__intro">
            <a className="brand footer__brand" href={assets} aria-label="Wevtex home">
              <img src={`${assets}mark-light.svg`} alt="" width="42" height="42" />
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
  return (
    <>
      <PageIntro label="Contact" title={<>Tell us about <em>your project.</em></>} description="Share what you’d like to build, what it needs to do and any timeline you have in mind." />
      <div className="interior-grid page-width">
        <section className="interior-card interior-card--dark">
          <span className="category-card__icon"><Icon name="mail" /></span>
          <h2>Email Wevtex</h2>
          <p><a className="interior-contact-link" href={emailHref}>{contactEmail}</a></p>
          {contactPhone && <p><a className="interior-contact-link" href={phoneHref}>{contactPhone}</a></p>}
          <a className="button button--lime" href={projectEmailHref}>Start an Email <Icon name="diagonal" /></a>
        </section>
        <section className="interior-card">
          <span className="category-card__icon"><Icon name="grid" /></span>
          <h2>What to include</h2>
          <ul className="project-brief">
            <li>The type of website and what you want it to achieve</li>
            <li>Any key features or examples you have in mind</li>
            <li>Your preferred timeline</li>
          </ul>
        </section>
      </div>
    </>
  );
}

const demoProjects = [{"id":"modeva","cat":"online-stores","name":"Modeva","type":"Fashion store","headline":"Wear your own story.","photo":"1529139574466-a303027c1d8b","color":"#ba583f"},{"id":"pureglow","cat":"online-stores","name":"PureGlow","type":"Beauty store","headline":"Make room for your glow.","photo":"1608248543803-ba4f8c70ae0b","color":"#a45878"},{"id":"casaliving","cat":"online-stores","name":"CasaLiving","type":"Home & lifestyle","headline":"Live beautifully, every day.","photo":"1600210492486-724fe5c67fb0","color":"#886a42"},{"id":"azure-retreat","cat":"booking-reservation","name":"Azure Retreat","type":"Hotel reservations","headline":"Somewhere to slow down.","photo":"1566073771259-6a8506099945","color":"#177c81"},{"id":"maison-table","cat":"booking-reservation","name":"Maison Table","type":"Restaurant reservations","headline":"Good food. Better company.","photo":"1517248135467-4c7edcad34c4","color":"#b98c4a"},{"id":"northline","cat":"presentation","name":"Northline Consulting","type":"Corporate website","headline":"Clarity changes everything.","photo":"1521737711867-e3b97375f902","color":"#2459db"},{"id":"forma","cat":"presentation","name":"Forma Architecture","type":"Studio portfolio","headline":"Space, shaped with intention.","photo":"1486406146926-c627a92ad1ab","color":"#a16445"},{"id":"pulse","cat":"custom-solutions","name":"Pulse Analytics","type":"Reporting dashboard","headline":"Understand your numbers.","photo":"1551288049-bebda4e38f71","color":"#8258ff"},{"id":"trackline","cat":"custom-solutions","name":"Trackline Portal","type":"Client portal","headline":"Every project, on track.","photo":"1454165804606-c3d57bc86b40","color":"#197d69"},{"id":"solecraft","cat":"online-stores","name":"Solecraft","type":"Sneaker store","headline":"Move without limits.","photo":"1542291026-7eec264c27ff","color":"#e45126"},{"id":"roast-and-co","cat":"online-stores","name":"Roast & Co","type":"Specialty coffee","headline":"Better mornings begin here.","photo":"1447933601403-0c6688de566e","color":"#986140"},{"id":"tempo","cat":"online-stores","name":"Tempo","type":"Sports equipment","headline":"Built for your next move.","photo":"1517836357463-d25dfeac3438","color":"#1964be"},{"id":"lumiere","cat":"online-stores","name":"Lumière","type":"Jewelry store","headline":"Small details. Lasting beauty.","photo":"1515562141207-7a88fb7ce338","color":"#a17a39"},{"id":"leaf-and-root","cat":"online-stores","name":"Leaf & Root","type":"Plant shop","headline":"Bring the outside in.","photo":"1416879595882-3373a0480b5b","color":"#537b45"},{"id":"paperfolk","cat":"online-stores","name":"Paperfolk","type":"Stationery store","headline":"Make space for ideas.","photo":"1455390582262-044cdead277a","color":"#8c62ac"},{"id":"velvet-spa","cat":"booking-reservation","name":"Velvet Spa","type":"Spa appointments","headline":"A moment just for you.","photo":"1540555700478-4be289fbecef","color":"#a27483"},{"id":"studio-cut","cat":"booking-reservation","name":"Studio Cut","type":"Barber appointments","headline":"Precision in every detail.","photo":"1503951914875-452162b0f3f1","color":"#b18143"},{"id":"atlas-escape","cat":"booking-reservation","name":"Atlas Escape","type":"Travel experiences","headline":"Go beyond the ordinary.","photo":"1464822759023-fed622ff2c3b","color":"#c77a32"},{"id":"flow-yoga","cat":"booking-reservation","name":"Flow Yoga","type":"Yoga class booking","headline":"Find your own rhythm.","photo":"1544367567-0f2fcb009e0b","color":"#7b8f73"},{"id":"driveaway","cat":"booking-reservation","name":"Driveaway","type":"Car rental reservations","headline":"The road is yours.","photo":"1492144534655-ae79c964c9d7","color":"#246bca"},{"id":"frame-session","cat":"booking-reservation","name":"Frame Session","type":"Photography appointments","headline":"Capture what matters.","photo":"1516035069371-29a1b244cc32","color":"#8c5e45"},{"id":"court-club","cat":"booking-reservation","name":"Court Club","type":"Sports court booking","headline":"Make time to play.","photo":"1595435934249-5df7ed86e1c0","color":"#357c57"},{"id":"motive","cat":"presentation","name":"Motive Studio","type":"Creative agency","headline":"Ideas with impact.","photo":"1558655146-d09347e92766","color":"#ee593d"},{"id":"evergreen","cat":"presentation","name":"Evergreen Energy","type":"Renewable energy company","headline":"Power a better tomorrow.","photo":"1473341304170-971dccb5ac1e","color":"#21865f"},{"id":"lexora","cat":"presentation","name":"Lexora","type":"Legal practice","headline":"Confidence through clarity.","photo":"1589829545856-d10d557cf95f","color":"#a48452"},{"id":"bloom-academy","cat":"presentation","name":"Bloom Academy","type":"Education center","headline":"Learn today. Lead tomorrow.","photo":"1503676260728-1c00da094a0b","color":"#e68a25"},{"id":"terra-build","cat":"presentation","name":"Terra Build","type":"Construction company","headline":"Building with purpose.","photo":"1541888946425-d81bb19240f5","color":"#c46f28"},{"id":"olive-dental","cat":"presentation","name":"Olive Dental","type":"Dental practice","headline":"A brighter everyday smile.","photo":"1606811971618-4486d14f3f99","color":"#239d9b"},{"id":"horizon-realty","cat":"presentation","name":"Horizon Realty","type":"Real estate agency","headline":"Find your next chapter.","photo":"1560518883-ce09059eeffa","color":"#976d44"},{"id":"stockroom","cat":"custom-solutions","name":"Stockroom","type":"Inventory manager","headline":"Know what is in stock.","photo":"1586528116311-ad8dd3c8310d","color":"#2a75aa"},{"id":"invoice-flow","cat":"custom-solutions","name":"Invoice Flow","type":"Invoice tracker","headline":"Stay on top of every invoice.","photo":"1554224155-6726b3ff858f","color":"#5d54cf"},{"id":"leadnest","cat":"custom-solutions","name":"Leadnest","type":"CRM workspace","headline":"Turn conversations into progress.","photo":"1553877522-43269d4ea984","color":"#c56849"},{"id":"taskgrid","cat":"custom-solutions","name":"Taskgrid","type":"Team task manager","headline":"Work together, clearly.","photo":"1522071820081-009f0129c71c","color":"#347c68"},{"id":"shiftboard","cat":"custom-solutions","name":"Shiftboard","type":"Staff scheduling","headline":"Make every shift count.","photo":"1506784983877-45594efa4cbe","color":"#3d70b4"},{"id":"supportdesk","cat":"custom-solutions","name":"Supportdesk","type":"Support ticket manager","headline":"Resolve requests with confidence.","photo":"1556761175-b413da4baf72","color":"#ac6b24"},{"id":"eventpilot","cat":"custom-solutions","name":"Eventpilot","type":"Event planning workspace","headline":"Bring every detail together.","photo":"1511578314322-379afb476865","color":"#aa528b"}];
const categoryUrl = id => id === 'online-stores' ? onlineStoresUrl : `${onlineStoresUrl}?category=${encodeURIComponent(id)}`;
const demoUrl = id => `${assets}demos/index.html?project=${encodeURIComponent(id)}`;
function DemoGallery({categoryId}) {
 const labels={ 'online-stores':['Collection','Shop now'], 'booking-reservation':['Experiences','Book now'],presentation:['Selected work','Discover'], 'custom-solutions':['Workspace','Overview'] };
 return <div className="live-project-grid">{demoProjects.filter(p=>p.cat===categoryId).map((p,i)=><article className="live-project" key={p.id} style={{'--project-accent':p.color}} data-kind={p.cat} data-variant={i%3}>
 <div className="live-project__body"><span className="live-project__index">CONCEPT / {String(i+1).padStart(2,'0')}</span><h3>{p.name}</h3><p className="live-project__type">{p.type}</p><p className="live-project__tagline">{p.headline}</p><a className="live-project__cta" href={demoUrl(p.id)}>View Project <Icon name="diagonal"/></a></div>
 <a className="live-project__mockup" href={demoUrl(p.id)} aria-label={`Open ${p.name} demo`}><div className="live-project__laptop"><div className="live-project__screen"><div className="live-project__mini-nav"><b>{p.name}</b><span>Home &nbsp; {labels[p.cat][0]}</span></div><div className="live-project__mini-hero"><img src={`https://images.unsplash.com/photo-${p.photo}?auto=format&fit=crop&w=720&q=85`} alt="" loading="lazy" onError={e=>{if(e.currentTarget.dataset.fallback)return;e.currentTarget.dataset.fallback='1';e.currentTarget.src=`${assets}images/${p.cat}.webp`;}}/><div><strong>{p.headline}</strong><small>{labels[p.cat][1]} ↗</small></div></div><div className="live-project__mini-bottom">{[0,1,2].map(n=><i key={n}/>)}</div></div><div className="live-project__base"/></div></a>
 </article>)}</div>;
}
function CategoryShowcase({category}) {
 return <section className="store-showcase"><div className="store-showcase__hero page-width"><div className="store-showcase__copy"><p className="eyebrow hero__eyebrow">Project Showcase</p><h1>{category.title}<br/><em>Web Projects</em></h1><p>{category.description}</p><div className="store-showcase__actions"><a className="button button--dark" href="#featured-projects">View Projects <Icon name="diagonal"/></a><a className="text-link" href={projectsUrl}>All categories <Icon name="diagonal"/></a></div></div><div className="store-showcase__visual"><img className="store-reference-hero" src={`${assets}images/${category.id}.webp`} alt={category.alt}/></div></div><section className="featured-projects page-width" id="featured-projects"><div className="featured-projects__heading"><h2>Featured Projects</h2><a className="text-link" href={projectsUrl}>View All Projects <Icon name="diagonal"/></a></div><div className="featured-projects__line"/><p>Explore interactive concept websites by Wevtex.</p><DemoGallery categoryId={category.id}/></section></section>;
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

function OnlineStoresPage() {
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
      <section className="featured-projects page-width" id="store-process"><h2>Our Process</h2><p>Discover the brand, design the shopping experience, build the storefront, and test the journey from product discovery to checkout.</p></section>
    </section>
  );
}

function App({ page }) {
  const selectedCategory = categories.find(c => c.id === new URLSearchParams(window.location.search).get('category')) || categories[0];
  const [panel, setPanel] = useState(null);
  const [language, setLanguage] = useState(() => localStorage.getItem('wevtex-language') || 'en');
  const copy = translations[language];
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
            <div className="top-bar__tools"><LanguageSwitcher language={language} onChange={setLanguage} /><SocialLinks /></div>
          </div>
        </div>
        <div className="header page-width">
          <a className="brand" href={assets} aria-label="Wevtex home">
            <img src={`${assets}mark.svg`} alt="" width="42" height="42" />
            <span>wevtex</span>
          </a>
          <nav className="nav" aria-label="Main navigation">
            {navigation.map(({ page: destination, href }) => (
              <a key={destination} href={href} aria-current={destination === (page === 'online-stores' ? 'projects' : page) ? 'page' : undefined}>{copy[destination]}</a>
            ))}
          </nav>
          <a className="button button--dark header__cta" href={contactUrl}>
            {copy.getInTouch} <Icon name="diagonal" />
          </a>
        </div>
      </header>

      <main className={page === 'home' ? undefined : 'interior'}>
        {page === 'about' && <AboutPage />}
        {page === 'contact' && <ContactPage />}
        {page === 'online-stores' && <><ProjectGalleryStyles />{selectedCategory.id === 'online-stores' ? <OnlineStoresPage /> : <CategoryShowcase category={selectedCategory} />}</>}
        {page === 'home' && (
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__art" aria-hidden="true">
            <img src={`${assets}images/hero.webp`} width="1448" height="1086" alt="" fetchPriority="high" />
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
          <PageIntro id="projects-title" label={copy.projects} title={copy.browse} description={copy.projectIntro} />
        )}
        {(page === 'home' || page === 'projects') && (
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
            <div className="contact__mark"><img src={`${assets}mark-light.svg`} alt="" width="60" height="65" /></div>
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

      <dialog ref={dialog} className="dialog" aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); setPanel(null); }} onClick={(event) => { if (event.target === event.currentTarget) setPanel(null); }}>
        <div className="dialog__surface">
          <button type="button" ref={closeButton} className="dialog__close" onClick={() => setPanel(null)} aria-label="Close"><Icon name="close" /></button>
          {panel === 'contact' && (
            <>
              <p className="eyebrow">Get in Touch</p>
              <h2 id="dialog-title">Tell us about your project</h2>
              <p className="dialog-intro">Share what you’d like to build, your goals and any timeline you have in mind.</p>
              <a className="button button--dark dialog-action" href={projectEmailHref}>Email Wevtex <Icon name="diagonal" /></a>
            </>
          )}
          {typeof panel === 'object' && panel && <ProjectExamples category={panel} onContact={() => setPanel('contact')} />}
        </div>
      </dialog>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App page={document.body.dataset.page || 'home'} />);
