import { createFileRoute } from '@tanstack/react-router';
import { ServicePage } from '@/features/service/service-page';

export const Route = createFileRoute('/service')({
  head: () => ({
    meta: [
      { title: 'Services | PT. Viena Trans Mandiri' },
      { name: 'description', content: 'Explore freight forwarding, customs brokerage, warehousing, trucking, packing and door-to-door services from PT. Viena Trans Mandiri.' },
      { property: 'og:title', content: 'Services | PT. Viena Trans Mandiri' },
      { property: 'og:description', content: 'International and domestic logistics services, cargo handling and affiliate warehousing in Jakarta and Surabaya.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: ServicePage,
});