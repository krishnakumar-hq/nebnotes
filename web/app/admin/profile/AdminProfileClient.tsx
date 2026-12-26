'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  linkWithCredential,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  sendPasswordResetEmail,
  updatePassword,
  verifyBeforeUpdateEmail,
} from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore/lite';
import { auth, db } from '../../../lib/firebase';
import { useAuth } from '../../../lib/authContext';
import { useAdminPortalExit } from '../../../components/admin/AdminPortalNavigationGuard';
import { validateAndNormalizePhoneNumber, validateEmailAddress } from '../../../lib/bachelorAuthValidation';
import { getPasswordPolicyError, getPasswordPolicyChecks, PASSWORD_POLICY_DESCRIPTION } from '../../../lib/registrationSecurity';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { ProfilePhotoUploader } from '../../../components/ProfilePhotoUploader';
import { ROLE_METADATA, type Permission, type StaffRole } from '../../../lib/rbac';
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  CheckCircle2,
  Mail,
  KeyRound,
  LogOut,
  ArrowLeft,
  Clock,
  Loader2,
  UserCheck,
} from 'lucide-react';

const PERMISSION_LABELS: Record<Permission, string> = {
  'dashboard.view': 'Access Administration Dashboard',
  'students.read': 'View Pseudonymized Student Directory',
  'students.support': 'Perform Student Support Actions',
  'analytics.read': 'View & Export Aggregate Learning Analytics',
  'content.read': 'View Curriculum & Study Materials',
  'content.create': 'Create Educational Content Drafts',
  'content.edit': 'Edit Educational Content Drafts',
  'content.review': 'Review & Approve Content Submissions',
  'content.publish': 'Publish Approved Educational Materials',
  'content.delete': 'Delete Educational Content (Reauth Required)',
  'admins.read': 'View Staff & Administrator Directory',
  'admins.manage': 'Assign & Revoke Staff Roles (Reauth Required)',
  'developers.read': 'View Developer Console Status',
  'system.monitor': 'Access Technical Operations Diagnostics',
  'security.audit.read': 'Inspect Full Security Audit Logs',
  'security.audit.summary': 'View Aggregated Security Event Summaries',
  'settings.manage': 'Manage System Security & Retention Settings',
};

function AdminProfileContent() {
  const { requestAdminPortalExit } = useAdminPortalExit();
  const {
    user,
    profile,
    loading,
    profileLoading,
    uploadProfilePicture,
    removeProfilePicture,
    updateUserProfile,
    reloadUser,
  } = useAuth();

  const [verifying, setVerifying] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [role, setRole] = useState<StaffRole | null>(null);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [isPrimarySuperAdmin, setIsPrimarySuperAdmin] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  const [displayName, setDisplayName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileNotice, setProfileNotice] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [newEmail, setNewEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [emailNotice, setEmailNotice] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailBusy, setEmailBusy] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordNotice, setPasswordNotice] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || user?.displayName || '');
      setPhoneInput(profile.phoneNumber || '');
    } else if (user) {
      setDisplayName(user.displayName || '');
    }
  }, [profile, user]);

  useEffect(() => {
    let active = true;
    if (loading || profileLoading) {
      setVerifying(true);
      return;
    }
    if (!user) {
      setAuthorized(false);
      setVerifying(false);
      return;
    }

    (async () => {
      setVerifying(true);
      setVerifyError(null);
      try {
        let token = await user.getIdToken();
        let res = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        if (res.status === 401) {
          token = await user.getIdToken(true);
          res = await fetch('/api/admin/verify', {
            method: 'GET',
            headers: { Authorization: `Bearer ${token}` },
            cache: 'no-store',
          });
        }
        const data = (await res.json().catch(() => null)) as {
          authorized?: boolean;
          role?: StaffRole;
          permissions?: Permission[];
          isPrimarySuperAdmin?: boolean;
          error?: string;
        } | null;

        if (!active) return;
        const ok = res.ok && data?.authorized === true;
        setAuthorized(ok);
        setRole(ok && data?.role ? data.role : null);
        setPermissions(ok && Array.isArray(data?.permissions) ? data.permissions : []);
        setIsPrimarySuperAdmin(Boolean(ok && data?.isPrimarySuperAdmin));
        setVerifyError(ok ? null : data?.error || 'Administrator authorization required.');
      } catch {
        if (!active) return;
        setAuthorized(false);
        setVerifyError('Unable to verify administrator session.');
      } finally {
        if (active) setVerifying(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [user, loading, profileLoading]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileNotice(null);
    setProfileError(null);
    const trimmedName = displayName.trim();
    if (!trimmedName || trimmedName.length < 2) {
      setProfileError('Please enter a display name (at least 2 characters).');
      return;
    }
    const normalizedPhone = phoneInput.trim() ? validateAndNormalizePhoneNumber(phoneInput) : { valid: true as const, value: '' };
    if (!normalizedPhone.valid) {
      setProfileError(normalizedPhone.error || 'Enter a valid phone number with its country code.');
      return;
    }
    setSavingProfile(true);
    try {
      await updateUserProfile({
        displayName: trimmedName,
        phoneNumber: normalizedPhone.value || '',
      });
      setPhoneInput(normalizedPhone.value || '');
      setProfileNotice('Profile saved. Contact phone remains UNVERIFIED; no SMS verification service is configured.');
    } catch (err: unknown) {
      const eObj = err as { message?: string };
      setProfileError(eObj.message || 'Could not update administrator profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleRequestEmailChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !user.email) return;
    setEmailError(null);
    setEmailNotice(null);
    const checked = validateEmailAddress(newEmail);
    if (!checked.valid || !checked.value) { setEmailError(checked.error || 'Enter a valid email.'); return; }
    if (checked.value.toLowerCase() === user.email.toLowerCase()) { setEmailError('Enter a different email address.'); return; }
    setEmailBusy(true);
    try {
      const passwordProvider = user.providerData.find((p) => p.providerId === 'password');
      if (passwordProvider) {
        if (!emailPassword) { setEmailError('Enter your current password to reauthenticate.'); return; }
        await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, emailPassword));
      } else {
        await reauthenticateWithPopup(user, new GoogleAuthProvider());
      }
      await verifyBeforeUpdateEmail(user, checked.value, { url: `${window.location.origin}/admin/profile`, handleCodeInApp: false });
      setEmailPassword('');
      setEmailNotice(`Verification sent to ${checked.value}. The account email will change only after you confirm that link.`);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      setEmailError(code === 'auth/requires-recent-login' ? 'Please sign in again, then request the email change.' : code === 'auth/invalid-credential' || code === 'auth/wrong-password' ? 'Current password is incorrect.' : (err as { message?: string })?.message || 'Could not start email verification.');
    } finally { setEmailBusy(false); }
  };

  const handleRefreshVerifiedEmail = async () => {
    if (!user) return;
    setEmailBusy(true); setEmailError(null); setEmailNotice(null);
    try {
      await user.reload();
      await user.getIdToken(true);
      if (!user.email || !user.emailVerified) { setEmailError('The new email has not been verified yet.'); return; }
      await updateDoc(doc(db, 'users', user.uid), { email: user.email, updatedAt: new Date().toISOString() });
      const refreshedUser = await reloadUser();
      if (!refreshedUser) throw new Error('The account session could not be refreshed.');
      const token = await refreshedUser.getIdToken(true);
      const response = await fetch('/api/admin/verify', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
      if (!response.ok) throw new Error('Verified email could not be synchronized with administrator records.');
      setEmailNotice(`Verified email ${refreshedUser.email} is now synchronized with your account and administrator record.`);
      setNewEmail('');
    } catch (err: unknown) {
      setEmailError((err as { message?: string })?.message || 'Email verification refresh failed.');
    } finally { setEmailBusy(false); }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !user.email) return;
    setPasswordNotice(null);
    setPasswordError(null);

    const policyError = getPasswordPolicyError(newPassword);
    if (policyError) {
      setPasswordError(policyError);
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    setSavingPassword(true);
    try {
      const cred = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, cred);
      await updatePassword(user, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordNotice('Password updated securely.');
    } catch (err: unknown) {
      const eObj = err as { code?: string; message?: string };
      if (eObj.code === 'auth/wrong-password' || eObj.code === 'auth/invalid-credential') {
        setPasswordError('Current password is incorrect.');
      } else {
        setPasswordError(eObj.message || 'Could not update password.');
      }
    } finally {
      setSavingPassword(false);
    }
  };

  const handleSendPasswordReset = async () => {
    if (!user?.email) return;
    setPasswordNotice(null);
    setPasswordError(null);
    try {
      await sendPasswordResetEmail(auth, user.email);
      setPasswordNotice(`Password reset link sent to ${user.email}.`);
    } catch (err: unknown) {
      const eObj = err as { message?: string };
      setPasswordError(eObj.message || 'Could not send password reset email.');
    }
  };

  const handleProvisionPasswordCredential = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !user.email) return;
    setPasswordNotice(null);
    setPasswordError(null);

    const policyError = getPasswordPolicyError(newPassword);
    if (policyError) {
      setPasswordError(policyError);
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }

    setSavingPassword(true);
    try {
      await reauthenticateWithPopup(user, new GoogleAuthProvider());
      const cred = EmailAuthProvider.credential(user.email, newPassword);
      await linkWithCredential(user, cred);
      await reloadUser();
      setNewPassword('');
      setConfirmPassword('');
      setPasswordNotice('Password credential provisioned and linked. You can now confirm administrative changes with your current password.');
    } catch (err: unknown) {
      const eObj = err as { code?: string; message?: string };
      if (eObj.code === 'auth/provider-already-linked') {
        setPasswordNotice('A password credential is already linked to this account. Refresh the page to use it.');
      } else {
        setPasswordError(eObj.message || 'Could not provision password credential.');
      }
    } finally {
      setSavingPassword(false);
    }
  };

  if (loading || (user && (profileLoading || verifying))) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>Verifying administrator profile session...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6">
        <Breadcrumb items={[{ label: 'Administration', href: '/admin' }, { label: 'Admin Profile' }]} />
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6 text-emerald-400" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Administrator Sign-In Required</h1>
          <p className="text-sm text-slate-600">
            Please sign in through the Administrator Portal to view your staff profile.
          </p>
          <Link
            href="/admin/login?returnUrl=/admin/profile"
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B]"
          >
            Sign In to Admin Portal
          </Link>
        </div>
      </div>
    );
  }

  if (!authorized || !role) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6">
        <Breadcrumb items={[{ label: 'Admin Profile' }]} />
        <div className="bg-white rounded-3xl p-8 border border-rose-200 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Administrator Access Required</h1>
          <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
            {verifyError || 'This account does not have active staff authorization.'}
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold"
          >
            Back to Admin Portal
          </Link>
        </div>
      </div>
    );
  }

  const avatarUrl = profile?.photoURL || user?.photoURL;
  const currentName = profile?.displayName || user.displayName || 'Administrator';
  const roleMeta = ROLE_METADATA[role];
  const hasPasswordProvider = user.providerData.some((p) => p.providerId === 'password');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-[#F8FAFC] min-h-screen">
      <div className="flex items-center justify-between">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Admin Dashboard</span>
        </Link>
        <button
          type="button"
          onClick={requestAdminPortalExit}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Exit Admin</span>
        </button>
      </div>

      {/* Administrator Identity Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <ProfilePhotoUploader
            avatarUrl={avatarUrl}
            displayName={currentName}
            onUpload={uploadProfilePicture}
            onRemove={removeProfilePicture}
            accent="navy"
          />

          <div className="space-y-2 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white text-[11px] font-bold uppercase tracking-wider">
                {roleMeta.label}
              </span>
              {isPrimarySuperAdmin && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                  Protected Primary Super Admin
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                Status: Active
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-900">{currentName}</h1>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{user.email}</span>
              </span>
              {user.emailVerified && (
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Email</span>
                </span>
              )}
            </div>

            <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
              {roleMeta.description}
            </p>
          </div>
        </div>
      </div>

      {/* Account Information & Security Metadata */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>Account Timeline</span>
          </div>
          <div className="text-xs text-slate-600 space-y-1.5 pt-1">
            <div>
              <span className="font-semibold text-slate-800">Created:</span>{' '}
              {user.metadata?.creationTime
                ? new Date(user.metadata.creationTime).toLocaleDateString()
                : 'Unavailable'}
            </div>
            <div>
              <span className="font-semibold text-slate-800">Last Sign-In:</span>{' '}
              {user.metadata?.lastSignInTime
                ? new Date(user.metadata.lastSignInTime).toLocaleString()
                : 'Unavailable'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <UserCheck className="w-4 h-4 text-emerald-600" />
            <span>Role Governance</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed pt-1">
            Staff roles and permissions are strictly controlled on the server. Administrators cannot elevate their own privileges from this profile.
          </p>
        </div>
      </div>

      {/* Profile Settings */}
      <form
        onSubmit={handleSaveProfile}
        className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4"
      >
        <h2 className="text-base font-bold text-slate-900">Administrator Profile Settings</h2>

        {profileError && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {profileError}
          </div>
        )}
        {profileNotice && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
            {profileNotice}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="admin-display-name" className="block text-xs font-semibold text-slate-700">
              Full Display Name
            </label>
            <input
              id="admin-display-name"
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={80}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="admin-phone" className="block text-xs font-semibold text-slate-700">
              Contact Phone (Optional, UNVERIFIED)
            </label>
            <input
              id="admin-phone"
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="+977 98XXXXXXXX"
              maxLength={30}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={savingProfile}
          className="px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold disabled:opacity-50"
        >
          {savingProfile ? 'Saving...' : 'Save Profile Settings'}
        </button>
        <p className="text-xs text-amber-800">Phone numbers are stored with country code and remain UNVERIFIED because this project has no configured phone verification provider.</p>
      </form>

      <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
        <h2 className="text-base font-bold text-slate-900">Administrator Email</h2>
        <p className="text-sm text-slate-600">Current Firebase identity: <span className="font-semibold">{user.email || 'Unavailable'}</span>{user.emailVerified ? ' · Verified' : ' · Unverified'}</p>
        {emailError && <p role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">{emailError}</p>}
        {emailNotice && <p role="status" className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">{emailNotice}</p>}
        <form onSubmit={handleRequestEmailChange} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="sr-only" htmlFor="admin-new-email">New email address</label>
          <input id="admin-new-email" type="email" required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} autoComplete="email" placeholder="New email address" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          {user.providerData.some((p) => p.providerId === 'password') && <><label className="sr-only" htmlFor="admin-email-password">Current password</label><input id="admin-email-password" type="password" required value={emailPassword} onChange={(e) => setEmailPassword(e.target.value)} autoComplete="current-password" placeholder="Current password" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" /></>}
          <button type="submit" disabled={emailBusy} className="px-4 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-semibold disabled:opacity-50">{emailBusy ? 'Working…' : 'Send verification link'}</button>
        </form>
        <button type="button" onClick={() => void handleRefreshVerifiedEmail()} disabled={emailBusy} className="px-4 py-2 rounded-xl border border-slate-300 text-slate-800 text-xs font-semibold disabled:opacity-50">I verified the new address · Refresh account</button>
      </section>

      {/* Security & Password Settings */}
      <div id="password-security" className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
        <div className="flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-slate-700" />
          <h2 className="text-base font-bold text-slate-900">Password &amp; Account Security</h2>
        </div>

        {passwordError && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {passwordError}
          </div>
        )}
        {passwordNotice && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
            {passwordNotice}
          </div>
        )}

        {hasPasswordProvider ? (
          <form onSubmit={handleChangePassword} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password (10+ chars, mixed combination)"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <div className="flex gap-2">
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs w-full"
              />
              <button
                type="submit"
                disabled={savingPassword}
                className="px-3.5 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-semibold shrink-0 disabled:opacity-50"
              >
                {savingPassword ? 'Updating...' : 'Update'}
              </button>
            </div>
            <div className="sm:col-span-3">
              <p className="text-[11px] text-slate-500">{PASSWORD_POLICY_DESCRIPTION}</p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500" aria-label="Password requirements">
                {[
                  { ok: getPasswordPolicyChecks(newPassword).minLength, label: '10+ characters' },
                  { ok: getPasswordPolicyChecks(newPassword).hasUppercase, label: 'Uppercase' },
                  { ok: getPasswordPolicyChecks(newPassword).hasLowercase, label: 'Lowercase' },
                  { ok: getPasswordPolicyChecks(newPassword).hasNumber, label: 'Number' },
                  { ok: getPasswordPolicyChecks(newPassword).hasSymbol, label: 'Special symbol' },
                ].map((item) => (
                  <li key={item.label} className={item.ok ? 'font-semibold text-emerald-700' : ''}>
                    {item.ok ? '✓' : '•'} {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
              <p className="font-semibold">Password Credential Required for Admin Mutations</p>
              <p>
                This account currently signs in via Google SSO only. Link a strong password credential below to satisfy the current-password verification policy, or send a password setup email.
              </p>
            </div>
            <form onSubmit={handleProvisionPasswordCredential} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password (10+ chars, mixed)"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <button
                type="submit"
                disabled={savingPassword}
                className="px-3.5 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-semibold disabled:opacity-50"
              >
                {savingPassword ? 'Linking...' : 'Link Password Credential'}
              </button>
            </form>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-600">
              <span>Or use email recovery to set a password:</span>
              <button
                type="button"
                onClick={handleSendPasswordReset}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold text-slate-800 hover:bg-slate-50"
              >
                Send Password Email
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Assigned Permissions Summary */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900">
            Permitted Operations ({permissions.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {permissions.map((perm) => (
            <div
              key={perm}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{PERMISSION_LABELS[perm] || perm}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminProfilePage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto py-16 text-center text-xs text-slate-400">Loading administrator profile...</div>}>
      <AdminProfileContent />
    </Suspense>
  );
}
