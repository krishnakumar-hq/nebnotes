import type { Metadata } from 'next';
import { AdminPortalNavigationGuard } from '../../components/admin/AdminPortalNavigationGuard';
import { AdminMutationReauthProvider } from '../../components/admin/AdminMutationReauthProvider';

export const metadata: Metadata = {
  title: 'Admin Portal | NEB Notes Nepal',
  robots: { index: false, follow: false, noarchive: true },
};

export default function PrivateAreaLayout({ children }: { children: React.ReactNode }) {
  return <AdminPortalNavigationGuard><AdminMutationReauthProvider>{children}</AdminMutationReauthProvider></AdminPortalNavigationGuard>;
}
