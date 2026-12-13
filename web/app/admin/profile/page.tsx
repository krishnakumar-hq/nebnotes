import type { Metadata } from 'next';
import { requirePrimaryAdminPage } from '../../../lib/adminPageAuth';
import { AdminSessionRefresher } from '../../../components/admin/AdminSessionRefresher';
import AdminProfileClient from './AdminProfileClient';

export const dynamic = 'force-dynamic';
export const runtime = 'edge';
export const metadata: Metadata = { title: 'Admin Account Settings | NEB Notes Nepal', robots: { index: false, follow: false, noarchive: true } };

export default async function AdminProfilePage() {
  await requirePrimaryAdminPage();
  return <><AdminSessionRefresher /><AdminProfileClient /></>;
}
