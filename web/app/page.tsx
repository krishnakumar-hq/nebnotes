import HomeClient from './HomeClient';
import { GradeExplorer3D } from '../components/3d/GradeExplorer3D';
import { HOME_METADATA, SITE_STRUCTURED_DATA } from '../lib/siteIdentity';
import { getHomepageDateLabels } from '../lib/nepalDateLabels';

export const metadata = HOME_METADATA;

export default function HomePage() {
  const initialToday = getHomepageDateLabels();
  const structuredData = JSON.stringify(SITE_STRUCTURED_DATA).replace(/</g, '\\u003c');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <HomeClient initialToday={initialToday} gradeExplorer={<GradeExplorer3D />} />
    </>
  );
}
