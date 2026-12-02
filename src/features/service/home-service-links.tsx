import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

type ServiceLink = { target: HTMLElement; className: string; html: string; translation: string | null };

// Keep the client's raw homepage intact while giving its Service menu router links.
export function HomeServiceLinks() {
  const [links, setLinks] = useState<ServiceLink[]>([]);
  useEffect(() => {
    const entries: ServiceLink[] = [];
    const originals: { target: HTMLElement; anchor: HTMLAnchorElement }[] = [];
    document.querySelectorAll<HTMLAnchorElement>('.landing header a[href="#services"], .landing header a[href="#quality"]').forEach(anchor => {
      const target = document.createElement('span');
      const entry = { target, className: anchor.className, html: anchor.innerHTML, translation: anchor.getAttribute('data-i18n') };
      target.className = 'contents';
      anchor.replaceWith(target);
      entries.push(entry);
      originals.push({ target, anchor });
    });
    setLinks(entries);
    return () => {
      originals.forEach(({ target, anchor }) => target.replaceWith(anchor));
    };
  }, []);
  return links.map((link, index) => createPortal(
    <Link to="/service" className={link.className} data-i18n={link.translation ?? undefined} dangerouslySetInnerHTML={{ __html: link.html }} />,
    link.target,
    `service-link-${index}`,
  ));
}