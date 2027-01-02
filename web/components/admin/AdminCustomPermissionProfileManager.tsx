'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { Chrome } from 'lucide-react';
import { obtainOperationReauthProof, userHasPasswordCredential, userHasGoogleCredential, type ReauthOperationBinding } from '../../lib/adminReauthClient';
import { ROLE_METADATA, ROLE_PERMISSIONS, type Permission, type StaffRole } from '../../lib/rbac';

type StaffOption = { uid: string; email: string; role: StaffRole; status: string };
type ProfileOption = { uid: string; role: string; permissions: Permission[]; updatedAt: string };
const ACTION = 'staff_permission_profile_update';
const RESOURCE_TYPE = 'staff_permission_profile';

export function AdminCustomPermissionProfileManager({
  user,
  canManage,
}: {
  user: User;
  canManage: boolean;
}) {
  const [staff, setStaff] = useState<StaffOption[]>([]);
  const [profiles, setProfiles] = useState<ProfileOption[]>([]);
  const [selectedUid, setSelectedUid] = useState('');
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [password, setPassword] = useState('');
  const hasPassword = userHasPasswordCredential(user);
  const hasGoogle = userHasGoogleCredential(user);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState('');

  const loadProfiles = useCallback(async () => {
    setLoading(true);
    setError('');
    setLoadError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/permission-profiles', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as {
        staff?: StaffOption[];
        profiles?: ProfileOption[];
        error?: string;
      } | null;
      if (!response.ok) throw new Error(data?.error || 'Custom permission profiles could not be loaded.');
      const nextStaff = Array.isArray(data?.staff) ? data.staff : [];
      setStaff(nextStaff);
      setProfiles(Array.isArray(data?.profiles) ? data.profiles : []);
      setSelectedUid((current) => nextStaff.some((item) => item.uid === current) ? current : nextStaff[0]?.uid || '');
    } catch (cause) {
      setStaff([]);
      setProfiles([]);
      setSelectedUid('');
      const message = cause instanceof Error ? cause.message : 'Custom permission profiles could not be loaded.';
      setLoadError(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { void loadProfiles(); }, [loadProfiles]);

  const selectedStaff = staff.find((item) => item.uid === selectedUid) || null;
  const selectedProfile = profiles.find((item) => item.uid === selectedUid && item.role === selectedStaff?.role);
  const baseline = selectedStaff ? [...(ROLE_PERMISSIONS[selectedStaff.role] || [])] : [];
  const profileIsCustom = Boolean(selectedProfile);

  useEffect(() => {
    if (!selectedStaff) {
      setPermissions([]);
      return;
    }
    const allowed = new Set(ROLE_PERMISSIONS[selectedStaff.role] || []);
    setPermissions(selectedProfile
      ? selectedProfile.permissions.filter((item) => allowed.has(item))
      : [...(ROLE_PERMISSIONS[selectedStaff.role] || [])]);
  }, [selectedUid, selectedStaff?.role, selectedProfile]);

  const permissionGroups = [
    { title: 'Content authoring', items: ['content.read', 'content.create', 'content.edit', 'content.review', 'content.publish', 'content.delete'] as Permission[] },
    { title: 'Students & analytics', items: ['students.read', 'students.support', 'analytics.read'] as Permission[] },
    { title: 'Administration & security', items: ['dashboard.view', 'admins.read', 'admins.manage', 'developers.read', 'system.monitor', 'security.audit.read', 'security.audit.summary', 'settings.manage'] as Permission[] },
  ].map((group) => ({
    ...group,
    items: group.items.filter((item: Permission) => baseline.includes(item)),
  })).filter((group) => group.items.length > 0);

  const togglePermission = (permission: Permission, checked: boolean) => {
    setPermissions((current) => checked
      ? Array.from(new Set<Permission>(current.concat(permission)))
      : current.filter((item) => item !== permission));
  };

  const saveProfile = async (event?: React.FormEvent) => {
    event?.preventDefault();
    if (!canManage || !selectedStaff || saving || (!hasPassword && !hasGoogle)) return;
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const normalizedPermissions = Array.from(new Set<Permission>(permissions)).filter((item) => baseline.includes(item)).sort();
      const bindingPayload = {
        uid: selectedStaff.uid,
        role: selectedStaff.role,
        permissions: normalizedPermissions,
      };
      const binding: ReauthOperationBinding = {
        action: ACTION,
        resourceType: RESOURCE_TYPE,
        resourceId: selectedStaff.uid,
        payload: bindingPayload,
      };
      const proof = await obtainOperationReauthProof(user, password, binding);
      const token = await user.getIdToken(true);
      const response = await fetch('/api/admin/permission-profiles', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'x-admin-reauth-proof': proof,
        },
        body: JSON.stringify(bindingPayload),
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { error?: string; customized?: boolean } | null;
      if (!response.ok) throw new Error(data?.error || 'The custom permission profile was not saved.');
      setPassword('');
      setNotice(data?.customized
        ? 'Custom least-privilege profile saved. Access is restricted to the selected permissions.'
        : 'Default role permissions restored for this staff account.');
      await loadProfiles();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The permission profile was not saved.');
    } finally {
      setPassword('');
      setSaving(false);
    }
  };

  return (
    <section className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#1D1D1F]">Custom staff permission profiles</h3>
          <p className="mt-1 text-xs leading-5 text-[#6E6E73]">
            This page only restricts permissions for an existing staff role. To grant someone the Admin role, use the Staff Roles panel above and assign their verified Firebase UID and email first. This editor cannot promote users, grant permissions outside their role, or customise Super Administrators.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadProfiles()}
          disabled={loading}
          className="rounded-lg border border-[#D6E1D7] px-3 py-2 text-xs font-semibold text-[#334155] disabled:opacity-50"
        >
          {loading ? 'Refreshing…' : 'Refresh Registry'}
        </button>
      </div>

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">{error}</p>}
      {notice && <p role="status" className="rounded-lg border border-[#DCE5DC] bg-[#F2F7F2] p-3 text-xs text-[#315B38]">{notice}</p>}

      {loading ? (
        <p className="text-xs text-[#6E6E73]">Loading active staff and permission profiles…</p>
      ) : loadError ? (
        <p role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          The staff registry could not be verified. Retry after checking the ANALYTICS_DB binding and the migration named in the error above.
        </p>
      ) : !canManage ? (
        <p className="text-xs text-[#6E6E73]">Only the primary administrator can change staff permission profiles.</p>
      ) : staff.length === 0 ? (
        <p className="text-xs text-[#6E6E73]">No active eligible staff accounts are available.</p>
      ) : (
        <form onSubmit={(event) => void saveProfile(event)} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-[#435247]">Active staff member</span>
              <select
                className="min-h-10 w-full rounded-lg border border-[#D6E1D7] bg-white px-3 py-2 text-sm"
                value={selectedUid}
                onChange={(event) => { setSelectedUid(event.target.value); setPassword(''); setNotice(''); }}
              >
                {staff.map((item) => (
                  <option key={item.uid} value={item.uid}>
                    {item.email} — {ROLE_METADATA[item.role].label}
                  </option>
                ))}
              </select>
            </label>
            <div className="rounded-lg bg-[#F5F5F7] px-3 py-2 text-xs text-[#4B5563]">
              {profileIsCustom ? 'Custom profile active' : 'Inheriting role defaults'}
            </div>
          </div>

          {selectedStaff && (
            <>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                The selected permissions can only remove capabilities from {selectedStaff.role}. The immutable primary owner is excluded. Every change requires a fresh current-password proof tied to this exact staff member and permission list.
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {permissionGroups.map((group) => (
                  <fieldset key={group.title} className="rounded-xl border border-[#E5E5EA] p-3">
                    <legend className="px-1 text-xs font-semibold text-[#1D1D1F]">{group.title}</legend>
                    <div className="space-y-2 pt-1">
                      {group.items.map((permission) => (
                        <label key={permission} className="flex items-center gap-2 text-xs text-[#374151]">
                          <input
                            type="checkbox"
                            checked={permissions.includes(permission)}
                            onChange={(event) => togglePermission(permission, event.target.checked)}
                            className="h-4 w-4 rounded border-slate-300"
                          />
                          <span>{permission}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#6E6E73]">{permissions.length} of {baseline.length} role permissions retained.</span>
                <button
                  type="button"
                  onClick={() => setPermissions(baseline)}
                  className="rounded-lg border border-[#D6E1D7] px-3 py-2 font-semibold text-[#334155]"
                >
                  Restore role defaults
                </button>
              </div>
              {hasPassword ? (
                <>
                  <label className="block max-w-md">
                    <span className="mb-1 block text-xs font-semibold text-[#435247]">Current administrator password</span>
                    <input
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="min-h-10 w-full rounded-lg border border-[#D6E1D7] bg-white px-3 py-2 text-sm"
                      placeholder="Required for this permission change"
                    />
                  </label>
                  <button type="submit" disabled={saving || !selectedStaff || !password} className="rounded-lg bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
                    {saving ? 'Verifying and saving…' : 'Verify & save permission profile'}
                  </button>
                </>
              ) : hasGoogle ? (
                <button type="button" onClick={() => { void saveProfile(); }} disabled={saving || !selectedStaff} className="inline-flex items-center gap-2 rounded-lg bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
                  <Chrome className="h-4 w-4" />{saving ? 'Verifying and saving…' : 'Continue with Google and save'}
                </button>
              ) : (
                <p className="text-xs text-amber-800">Link an Email/Password or Google sign-in method in Admin Profile before changing permissions.</p>
              )}
            </>
          )}
        </form>
      )}
    </section>
  );
}
