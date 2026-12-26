import type { Metadata } from 'next';
import TagRail from '../components/ciel/TagRail';
import { RevealObserver } from '../components/ciel/Motion';
import Publications from '../components/Publications';
import SiteFooter from '../components/SiteFooter';
import SiteNav from '../components/SiteNav';

export const metadata: Metadata = {
  title: 'Publications · Yujia Zeng',
  alternates: { canonical: '/publication' },
};

export default function PublicationPage() {
  return (
    <>
      <TagRail />
      <RevealObserver />
      <div className="page">
        <SiteNav />

        <main className="pt-12 md:pt-16">
          <Publications />
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
