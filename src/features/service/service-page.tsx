import { Link } from '@tanstack/react-router';
import { Check, ChevronDown, Menu, Warehouse, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import logoHtml from './logo.html?raw';
import content from './content.json';
import { serviceCover, serviceImages } from './media';

type Language = 'en' | 'id';
type ServiceTab = 'services' | 'warehousing';
const labels = {
  en: { home: 'HOME', service: 'SERVICE', about: 'ABOUT US', contact: 'CONTACT', call: 'Call us:', language: 'ENGLISH', footer: 'Licensed International & Domestic Freight Forwarder since March 2nd, 2007 providing air, sea, overland, custom brokerage, and warehousing solutions across Indonesia.' },
  id: { home: 'BERANDA', service: 'LAYANAN', about: 'TENTANG KAMI', contact: 'KONTAK', call: 'Hubungi kami:', language: 'BAHASA INDONESIA', footer: 'International & Domestic Freight Forwarder berlisensi lengkap sejak 2 Maret 2007 untuk layanan udara, laut, darat, kepabeanan, dan pergudangan di seluruh Indonesia.' },
};
const submenu = ['All Services »', 'Air & Sea Freight', 'Custom Brokerage', 'Warehousing (1.500 m³) & Trucking', 'Door to Door & Project Cargo'];
const footerServices = ['Custom Brokerage', 'Warehousing (1.500 m³)', 'Distribution / Trucking', 'Air & Ocean Consolidation', 'Sea Air & Door to Door', 'Project Cargo & Insurance'];

function Logo({ footer = false }: { footer?: boolean }) {
  return <span className={`service-logo block ${footer ? 'service-footer-logo' : ''}`} dangerouslySetInnerHTML={{ __html: logoHtml }} />;
}

function ServiceHeader({ language, onLanguage }: { language: Language; onLanguage: (language: Language) => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const languageRef = useRef<HTMLDivElement>(null);
  const text = labels[language];
  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (event.target instanceof Node && !languageRef.current?.contains(event.target)) setLanguageOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  const navigation = <>
    <Link to="/" className="hover:text-navy" onClick={() => setMobileOpen(false)}>{text.home}</Link>
    <div className="group relative">
      <Link to="/service" className="inline-flex py-1 hover:text-navy" onClick={() => setMobileOpen(false)} aria-current="page">{text.service}</Link>
      <div className="absolute left-0 top-full z-50 hidden w-60 pt-2 group-hover:block group-focus-within:block max-lg:hidden">
        <div className="border border-service-rule bg-service-paper py-1.5 text-xs font-semibold text-service-body shadow-lg rounded-md">
          {submenu.map(item => <Link key={item} to="/service" className="block px-4 py-2 hover:bg-service-surface hover:text-navy">{item}</Link>)}
        </div>
      </div>
    </div>
    <Link to="/" hash="welcome" className="hover:text-navy" onClick={() => setMobileOpen(false)}>{text.about}</Link>
    <a href="#contact" className="hover:text-navy" onClick={() => setMobileOpen(false)}>{text.contact}</a>
  </>;

  return <header className="sticky top-0 z-40 border-b border-service-rule bg-service-paper">
    <div className="service-container flex items-center justify-between gap-6 py-3">
      <Link to="/" aria-label="PT. Viena Trans Mandiri Home" className="shrink-0 py-0.5"><Logo /></Link>
      <div className="hidden max-w-2xl flex-1 flex-col items-end lg:flex">
        <div className="mb-3 w-full border-b border-service-rule pb-3 text-right">
          <span className="mr-1.5 text-sm text-service-muted/60">{text.call}</span>
          <a href="tel:+622186612995" className="text-[17px] text-service-ink hover:text-navy">+62 21 86612995 - 86613675</a>
        </div>
        <nav aria-label="Main navigation" className="flex items-center gap-8 font-heading text-[13px] font-extrabold text-service-ink">
          {navigation}
          <div className="relative" ref={languageRef}>
            <Button variant="ghost" className="h-auto gap-2 px-1.5 py-1 font-heading text-[13px] font-extrabold" aria-expanded={languageOpen} aria-controls="service-language-menu" onClick={() => setLanguageOpen(!languageOpen)} onKeyDown={event => { if (event.key === 'Escape') setLanguageOpen(false); }}>
              <span aria-hidden="true">{language === 'en' ? '🇬🇧' : '🇮🇩'}</span>{text.language}<ChevronDown className="size-3" />
            </Button>
            {languageOpen && <div id="service-language-menu" className="absolute right-0 mt-2 w-48 rounded-md border border-service-rule bg-service-paper py-1 shadow-lg">
              {(['en', 'id'] as const).map(lang => <Button key={lang} variant="ghost" className="h-auto w-full justify-start px-3.5 py-2 text-xs font-bold" onClick={() => { onLanguage(lang); setLanguageOpen(false); }}><span aria-hidden="true">{lang === 'en' ? '🇬🇧' : '🇮🇩'}</span>{labels[lang].language}</Button>)}
            </div>}
          </div>
        </nav>
      </div>
      <div className="flex items-center gap-2 lg:hidden">
        <Button variant="outline" className="text-xs font-bold" aria-label="Change language" onClick={() => onLanguage(language === 'en' ? 'id' : 'en')}><span aria-hidden="true">{language === 'en' ? '🇬🇧' : '🇮🇩'}</span>{language.toUpperCase()}</Button>
        <Button variant="ghost" size="icon" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="service-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {mobileOpen && <nav id="service-mobile-menu" aria-label="Mobile navigation" className="flex flex-col gap-3 border-t border-service-rule px-4 pb-4 pt-3 font-heading text-xs font-extrabold text-service-ink lg:hidden">
      <p className="font-sans font-normal text-service-muted">{text.call} <a href="tel:+622186612995">+62 21 86612995 - 86613675</a></p>{navigation}
    </nav>}
  </header>;
}

function ServiceFooter({ language }: { language: Language }) {
  return <footer id="contact" className="service-footer text-service-footer-text">
    <div className="service-container py-12 sm:py-14">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Link to="/" aria-label="PT. Viena Trans Mandiri Home" className="mb-5 inline-block rounded bg-service-paper px-3 py-2"><Logo footer /></Link>
          <p className="mb-4 text-xs leading-relaxed">{labels[language].footer}</p>
          <p className="text-[11px] text-service-footer-text/80">© 2007 – 2026 PT. Viena Trans Mandiri.<br />All Rights Reserved.</p>
        </div>
        <div className="lg:col-span-3">
          <h4 className="mb-4 font-heading text-sm font-bold text-service-paper">SERVICES</h4>
          <ul className="space-y-2 text-xs">{footerServices.map(item => <li key={item}><Link to="/service" className="hover:text-limebrand">{item}</Link></li>)}</ul>
          <div className="mt-4 border-t border-service-footer-rule pt-3 text-xs leading-relaxed"><span className="mb-1 block font-semibold text-service-paper">Head Office:</span>Jl. Radin Inten II No. 7 H2, Duren Sawit, Jakarta Timur 13440, DKI Jakarta, Indonesia</div>
        </div>
        <div className="md:col-span-2 lg:col-span-5">
          <h4 className="font-heading text-base font-extrabold text-service-paper">GET IN TOUCH</h4>
          <div className="mb-4 mt-2 h-0.5 w-10 bg-service-paper/80" />
          <p className="mb-4 text-xs leading-relaxed">We are also active in social media. You can find us on below addresses.</p>
          <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
            <div><h5 className="mb-2 font-heading text-xs font-bold text-service-paper">Contact Information:</h5><ul className="list-disc space-y-1.5 pl-4 marker:text-limebrand"><li>Phone: <a href="tel:+622186612995" className="hover:text-limebrand">+62 21 86612995 – 86613675</a></li><li>Fax: +62 21 86612994</li><li>Email: <a href="mailto:vienatrans@cbn.net.id" className="hover:text-limebrand">vienatrans@cbn.net.id</a></li></ul></div>
            <div><h5 className="mb-2 font-heading text-xs font-bold text-service-paper">Office Hours:</h5><ul className="list-disc space-y-1.5 pl-4 marker:text-limebrand"><li>Monday – Friday: 9:00 AM – 5:00 PM</li><li>Saturday: 9:00 AM – 2:00 PM</li><li>Closed on Sundays and public holidays.</li></ul></div>
          </div>
          <ul className="mt-4 list-disc space-y-1.5 border-t border-service-footer-rule pl-4 pt-3 text-xs marker:text-limebrand">{[['Facebook', '@VienaTrans'], ['Official Twitter', '@VienaTrans'], ['LinkedIn', 'PT.VIENA TRANS MANDIRI'], ['Instagram', '@vienatrans.id']].map(([name, handle]) => <li key={name}>{name}: <a href="#contact" className="text-service-social underline hover:text-limebrand">{handle}</a></li>)}</ul>
        </div>
      </div>
    </div>
    <div className="bg-navy-dark px-4 py-3.5"><div className="service-container flex flex-col items-center justify-between gap-2 text-[11px] sm:flex-row"><p>Designed by <strong className="text-service-paper">PT. Viena Trans Mandiri</strong> IT Team.</p><p>Air • Sea • Ground Logistics Solutions</p></div></div>
  </footer>;
}

export function ServicePage() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<ServiceTab>('services');
  const tabRefs = useRef<Partial<Record<ServiceTab, HTMLButtonElement | null>>>({});
  return <div className="service-page">
    <ServiceHeader language={language} onLanguage={setLanguage} />
    <main>
      <div className="relative flex h-48 items-center overflow-hidden sm:h-60">
        <img src={serviceCover} alt="Services PT. Viena Trans Mandiri" className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
        <div className="service-cover-overlay absolute inset-0" />
        <div className="service-container relative"><h1 className="font-heading text-2xl font-extrabold text-service-paper sm:text-4xl">SERVICES</h1></div>
      </div>
      <nav aria-label="Breadcrumb" className="border-b border-service-rule"><div className="service-container flex items-center gap-2 py-3 text-xs text-service-muted"><Link to="/" className="font-semibold text-service-ink hover:text-navy">Home</Link><span aria-hidden="true">›</span><span aria-current="page">All Services</span></div></nav>
      <div className="service-container py-12 sm:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-3">
            <div role="tablist" aria-label="Service categories" className="flex flex-col gap-2.5">
              {(['services', 'warehousing'] as const).map(tab => <Button key={tab} ref={element => { tabRefs.current[tab] = element; }} id={`sidebtn-${tab}`} variant="outline" role="tab" aria-selected={activeTab === tab} aria-controls={`service-panel-${tab}`} tabIndex={activeTab === tab ? 0 : -1} data-state={activeTab === tab ? 'active' : 'inactive'} className="service-tab h-12 w-full rounded-none border-service-side-border px-4 font-heading text-xs font-bold text-service-side shadow-none hover:border-navy hover:bg-navy hover:text-service-paper" onClick={() => setActiveTab(tab)} onKeyDown={event => {
                if (['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
                  event.preventDefault();
                  const next = event.key === 'Home' ? 'services' : event.key === 'End' ? 'warehousing' : tab === 'services' ? 'warehousing' : 'services';
                  setActiveTab(next); tabRefs.current[next]?.focus();
                }
              }}>{tab.toUpperCase()}</Button>)}
            </div>
          </aside>
          <div className="space-y-12 lg:col-span-9">
            <section key={activeTab} id={`service-panel-${activeTab}`} role="tabpanel" aria-labelledby={`sidebtn-${activeTab}`} tabIndex={0} className="service-panel rounded-md border border-service-rule bg-service-surface p-6 sm:p-8">
              <div className="flex items-center gap-2.5">{activeTab === 'warehousing' && <Warehouse className="size-6 text-navy" />}<h2 className="font-heading text-xl font-extrabold text-service-ink sm:text-2xl">{activeTab.toUpperCase()}</h2></div>
              <div className="mb-5 mt-2.5 h-0.5 w-10 bg-navy" />
              {activeTab === 'services' && <>
                <p className="mb-5 text-xs leading-relaxed sm:text-sm">{content.intro}</p>
                <ul className="mb-6 grid grid-cols-1 gap-x-6 gap-y-2.5 text-xs font-semibold text-service-ink sm:grid-cols-2 sm:text-[13px]">{content.services.map((service, index) => <li key={service} className={`flex items-center gap-2.5 ${index === content.services.length - 1 ? 'sm:col-span-2' : ''}`}><span className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-navy text-service-paper"><Check className="size-3" strokeWidth={3} /></span>{service}</li>)}</ul>
              </>}
              <div className={`space-y-3 text-xs leading-relaxed sm:text-sm ${activeTab === 'services' ? 'border-t border-service-rule pt-4' : ''}`}>{content.warehouseParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3">{content.cards.map((card, index) => <article key={card.title} className="group min-w-0">
              <div className="mb-3.5 h-44 overflow-hidden bg-service-surface"><img src={serviceImages[index]} alt={card.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" /></div>
              <h3 className="mb-1.5 font-heading text-base font-bold text-service-ink">{card.title}</h3><p className="text-xs leading-relaxed text-service-muted">{card.description}</p>
            </article>)}</div>
          </div>
        </div>
      </div>
    </main>
    <ServiceFooter language={language} />
  </div>;
}