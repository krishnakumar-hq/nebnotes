import HomeClient from './HomeClient';
import { HOME_METADATA, SITE_STRUCTURED_DATA } from '../lib/siteIdentity';

export const metadata = HOME_METADATA;

export default function HomePage() {
  const structuredData = JSON.stringify(SITE_STRUCTURED_DATA).replace(/</g, '\\u003c');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <HomeClient />
    </>
  );
}
