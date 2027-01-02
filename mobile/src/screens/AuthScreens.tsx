import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { HIGHER_SECONDARY_STREAMS } from '../../../shared/subjectAcademicMetadata';
import { BACHELOR_SEMESTERS } from '../../../shared/data/bachelors';
import { NEPAL_BACHELOR_COLLEGES, PREVIOUS_EDUCATION_SUGGESTIONS } from '../../../shared/authValidation';
import { isMobileBachelorProfile } from '../auth/profileCompletion';
import { THEME } from '../theme';
import { useAuth } from '../auth/AuthContext';
import { googleClientIds, mobileApiBaseUrl, turnstileSiteKey } from '../lib/firebase';
import { TurnstileChallenge } from '../components/TurnstileChallenge';

WebBrowser.maybeCompleteAuthSession();

const COUNTRY_CODES = [
  { name: 'Nepal', code: '+977' },
  { name: 'India', code: '+91' },
  { name: 'Bangladesh', code: '+880' },
  { name: 'Bhutan', code: '+975' },
  { name: 'Pakistan', code: '+92' },
  { name: 'Sri Lanka', code: '+94' },
  { name: 'Afghanistan', code: '+93' },
  { name: 'United States', code: '+1' },
  { name: 'Canada', code: '+1' },
  { name: 'United Kingdom', code: '+44' },
  { name: 'Australia', code: '+61' },
  { name: 'New Zealand', code: '+64' },
  { name: 'United Arab Emirates', code: '+971' },
  { name: 'Qatar', code: '+974' },
  { name: 'Saudi Arabia', code: '+966' },
  { name: 'Malaysia', code: '+60' },
  { name: 'Singapore', code: '+65' },
  { name: 'Japan', code: '+81' },
  { name: 'South Korea', code: '+82' },
  { name: 'Germany', code: '+49' },
  { name: 'France', code: '+33' },
  { name: 'Italy', code: '+39' },
];

async function verifyMobileTurnstile(token: string, action: 'register' | 'login' | 'forgot-password'): Promise<void> {
  if (!token) throw new Error('Please complete the security verification.');
  let response: Response;
  try {
    response = await fetch(`${mobileApiBaseUrl}/api/auth/verify-turnstile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, action }),
    });
  } catch {
    throw new Error('Security verification could not reach NEB Notes Nepal. Check your connection and retry.');
  }
  const payload = await response.json().catch(() => null) as { success?: boolean; error?: string } | null;
  if (!response.ok || !payload?.success) {
    throw new Error(payload?.error || 'Security verification failed. Please complete the check again.');
  }
}

function AuthPage({ title, subtitle, children }: React.PropsWithChildren<{ title: string; subtitle: string }>) {
  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.pageContent} keyboardShouldPersistTaps="handled">
        <View style={styles.brandMark}><Text style={styles.brandInitials}>N</Text></View>
        <Text style={styles.brandName}>NEB Notes Nepal</Text>
        <Text style={styles.pageTitle}>{title}</Text>
        <Text style={styles.pageSubtitle}>{subtitle}</Text>
        <View style={styles.card}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label, value, onChangeText, secureTextEntry, keyboardType, autoCapitalize, autoComplete, placeholder,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'words' | 'sentences';
  autoComplete?: 'email' | 'name' | 'password' | 'new-password';
  placeholder?: string;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType || 'default'}
        autoCapitalize={autoCapitalize || 'sentences'}
        autoComplete={autoComplete}
        textContentType={autoComplete === 'new-password' ? 'newPassword' : autoComplete === 'password' ? 'password' : autoComplete === 'email' ? 'emailAddress' : autoComplete === 'name' ? 'name' : 'none'}
        placeholder={placeholder}
        placeholderTextColor={THEME.colors.textMuted}
        style={styles.input}
        autoCorrect={false}
      />
    </View>
  );
}

function PrimaryButton({ label, onPress, loading, disabled }: {
  label: string; onPress: () => void; loading?: boolean; disabled?: boolean;
}) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.82}
      disabled={disabled || loading}
      onPress={onPress}
      style={[styles.primaryButton, (disabled || loading) && styles.buttonDisabled]}
    >
      {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryButtonText}>{label}</Text>}
    </TouchableOpacity>
  );
}

function TextAction({ label, onPress }: { label: string; onPress: () => void }) {
  return <TouchableOpacity accessibilityRole="button" onPress={onPress} style={styles.textAction}><Text style={styles.textActionText}>{label}</Text></TouchableOpacity>;
}

function ErrorMessage({ value }: { value: string | null }) {
  if (!value) return null;
  return <View accessibilityRole="alert" style={styles.errorBox}><Text style={styles.errorText}>{value}</Text></View>;
}

function PhoneField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const parsed = value.match(/^(\+\d{1,4})\s*(.*)$/);
  const selectedCode = parsed?.[1] || '+977';
  const number = parsed?.[2] || '';
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [customCode, setCustomCode] = useState('+');

  const selectedLabel = custom ? 'Other' : (COUNTRY_CODES.find((item) => item.code === selectedCode)?.name || 'Other');
  const currentCode = custom ? customCode : selectedCode;

  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>Mobile number</Text>
      <View style={styles.phoneRow}>
        <TouchableOpacity accessibilityRole="button" style={styles.countryButton} onPress={() => setOpen(true)}>
          <Text style={styles.countryButtonText}>{selectedLabel} ▾</Text>
          {!custom && <Text style={styles.countryCodeText}>{selectedCode}</Text>}
        </TouchableOpacity>
        <TextInput
          accessibilityLabel="Mobile number digits"
          style={[styles.input, styles.phoneInput]}
          value={number}
          onChangeText={(text) => onChange(`${currentCode} ${text.replace(/[^0-9]/g, '')}`)}
          keyboardType="phone-pad"
          placeholder="98XXXXXXXX"
          placeholderTextColor={THEME.colors.textMuted}
        />
      </View>
      {custom && (
        <TextInput
          accessibilityLabel="Custom international calling code"
          style={styles.input}
          value={customCode}
          onChangeText={(text) => {
            const clean = text.startsWith('+') ? text : `+${text}`;
            setCustomCode(clean.replace(/[^+0-9]/g, '').slice(0, 5));
            onChange(`${clean.replace(/[^+0-9]/g, '').slice(0, 5)} ${number}`);
          }}
          keyboardType="phone-pad"
          placeholder="Country code, e.g. +49"
        />
      )}
      <Text style={styles.fieldHint}>Nepal (+977) is selected by default. Choose another country or enter a custom calling code.</Text>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.countryModal}>
            <Text style={styles.modalTitle}>Select country calling code</Text>
            <ScrollView>
              {COUNTRY_CODES.map((item) => (
                <TouchableOpacity key={item.name} style={styles.countryOption} onPress={() => {
                  setCustom(false);
                  setOpen(false);
                  onChange(`${item.code} ${number}`);
                }}>
                  <Text style={styles.countryOptionText}>{item.name}</Text>
                  <Text style={styles.countryCodeText}>{item.code}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={styles.countryOption} onPress={() => {
                setCustom(true);
                setCustomCode('+');
                setOpen(false);
                onChange(`+ ${number}`);
              }}>
                <Text style={styles.countryOptionText}>Other / custom calling code</Text>
                <Text style={styles.countryCodeText}>+</Text>
              </TouchableOpacity>
            </ScrollView>
            <TextAction label="Close" onPress={() => setOpen(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

export function LoginScreen() {
  const router = useRouter();
  const { signInWithEmail, signInWithGoogle, isConfigured, accountError, clearAccountError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const googleConfigured = Platform.OS === 'android'
    ? Boolean(googleClientIds.android)
    : Platform.OS === 'ios'
      ? Boolean(googleClientIds.ios)
      : Boolean(googleClientIds.web);
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    androidClientId: googleClientIds.android || undefined,
    iosClientId: googleClientIds.ios || undefined,
    webClientId: googleClientIds.web || undefined,
  });

  useEffect(() => {
    if (response?.type !== 'success') return;
    const idToken = response.params.id_token;
    if (!idToken) {
      setError('Google did not return an ID token. Check the configured OAuth client IDs.');
      return;
    }
    setBusy(true);
    void signInWithGoogle(idToken)
      .then(() => router.replace('/profile'))
      .catch((reason) => setError((reason as Error).message || 'Google sign-in failed.'))
      .finally(() => setBusy(false));
  }, [response, signInWithGoogle, router]);

  const handleLogin = async () => {
    setBusy(true);
    setError(null);
    clearAccountError();
    try {
      await verifyMobileTurnstile(turnstileToken, 'login');
      await signInWithEmail(email, password);
      router.replace('/profile');
    } catch (reason) {
      setError((reason as Error).message || 'Could not sign in.');
      setTurnstileToken('');
      setTurnstileResetKey((value) => value + 1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthPage title="Sign in" subtitle="Use your existing NEB Notes student account.">
      {!isConfigured && <ErrorMessage value="Firebase is not configured for this build. Public study materials remain available; sign-in is disabled." />}
      <ErrorMessage value={error || accountError} />
      <Field label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" placeholder="you@example.com" />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" autoComplete="password" placeholder="Enter your password" />
      <TextAction label="Forgot password?" onPress={() => router.push('/auth/forgot-password')} />
      <TurnstileChallenge key={turnstileResetKey} baseUrl={mobileApiBaseUrl} siteKey={turnstileSiteKey} action="login" onToken={setTurnstileToken} onError={setError} />
      <PrimaryButton label="Sign in" onPress={handleLogin} loading={busy} disabled={!isConfigured || !email.trim() || !password || !turnstileToken} />
      {googleConfigured ? (
        <PrimaryButton label="Continue with Google" onPress={() => { void promptAsync(); }} disabled={!request || busy} />
      ) : (
        <Text style={styles.fieldHint}>Google sign-in is hidden until the Android, iOS or web OAuth client ID is configured for this build.</Text>
      )}
      <TextAction label="Create a student account" onPress={() => router.push('/auth/register')} />
      <TextAction label="Continue browsing as guest" onPress={() => router.replace('/home')} />
    </AuthPage>
  );
}

export function RegisterScreen() {
  const router = useRouter();
  const { signUpWithEmail, isConfigured } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('+977 ');
  const [grade, setGrade] = useState('12');
  const [stream, setStream] = useState('science');
  const [busy, setBusy] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleRegister = async () => {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await verifyMobileTurnstile(turnstileToken, 'register');
      const result = await signUpWithEmail({
        fullName, email, password, confirmPassword, phoneNumber, targetGrade: grade, targetStream: stream,
      });
      if (result.verificationEmailSent) {
        setNotice('Your student account has been created. Check your inbox for the email verification link.');
      } else {
        setNotice(`Your student account was created, but the verification email could not be sent: ${result.verificationEmailError || 'Please request it again from Profile.'}`);
      }
      router.replace('/auth/verify-email');
    } catch (reason) {
      setError((reason as Error).message || 'Registration failed.');
      setTurnstileToken('');
      setTurnstileResetKey((value) => value + 1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthPage title="Create your account" subtitle="Register once and use the same Firebase account on the website and mobile app.">
      <ErrorMessage value={error} />
      {!isConfigured && <ErrorMessage value="Firebase is not configured. Registration is unavailable in this build." />}
      <Field label="Full name" value={fullName} onChangeText={setFullName} autoComplete="name" placeholder="Your full name" />
      <Field label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" placeholder="you@example.com" />
      <PhoneField value={phoneNumber} onChange={setPhoneNumber} />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" autoComplete="new-password" placeholder="10+ characters, upper/lowercase, number and symbol" />
      <Field label="Confirm password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry autoCapitalize="none" autoComplete="new-password" placeholder="Re-enter your password" />
      <Text style={styles.fieldLabel}>Current class</Text>
      <View style={styles.choiceRow}>
        {['6', '7', '8', '9', '10', '11', '12'].map((value) => (
          <TouchableOpacity key={value} onPress={() => setGrade(value)} style={[styles.choice, grade === value && styles.choiceSelected]}>
            <Text style={[styles.choiceText, grade === value && styles.choiceTextSelected]}>{value}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {(grade === '11' || grade === '12') && (
        <>
          <Text style={styles.fieldLabel}>Study stream</Text>
          <View style={styles.choiceRow}>
            {HIGHER_SECONDARY_STREAMS.map((value) => (
              <TouchableOpacity key={value} onPress={() => setStream(value)} style={[styles.choice, stream === value && styles.choiceSelected]}>
                <Text style={[styles.choiceText, stream === value && styles.choiceTextSelected]}>{value.charAt(0).toUpperCase() + value.slice(1)}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}
      <TurnstileChallenge key={turnstileResetKey} baseUrl={mobileApiBaseUrl} siteKey={turnstileSiteKey} action="register" onToken={setTurnstileToken} onError={setError} />
      {notice && <Text style={styles.successText}>{notice}</Text>}
      <PrimaryButton label="Create account" onPress={handleRegister} loading={busy} disabled={!isConfigured || !fullName.trim() || !email.trim() || !password || !confirmPassword || !turnstileToken} />
      <TextAction label="Already have an account? Sign in" onPress={() => router.replace('/auth/login')} />
    </AuthPage>
  );
}

export function ForgotPasswordScreen() {
  const router = useRouter();
  const { sendPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await verifyMobileTurnstile(turnstileToken, 'forgot-password');
      await sendPasswordReset(email);
      setSent(true);
    } catch (reason) {
      const failure = reason as { code?: string; message?: string };
      if (failure.code === 'auth/user-not-found') {
        setSent(true);
      } else {
        setError(failure.message || 'Could not request a password reset.');
      }
      setTurnstileToken('');
      setTurnstileResetKey((value) => value + 1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthPage title="Reset password" subtitle="Request a password-reset email for your existing Firebase account.">
      <ErrorMessage value={error} />
      {sent && <Text style={styles.successText}>If the address belongs to an account, Firebase will send password-reset instructions.</Text>}
      <Field label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" placeholder="you@example.com" />
      <TurnstileChallenge key={turnstileResetKey} baseUrl={mobileApiBaseUrl} siteKey={turnstileSiteKey} action="forgot-password" onToken={setTurnstileToken} onError={setError} />
      <PrimaryButton label="Send reset email" onPress={submit} loading={busy} disabled={!email.trim() || !turnstileToken} />
      <TextAction label="Back to sign in" onPress={() => router.replace('/auth/login')} />
    </AuthPage>
  );
}

export function VerifyEmailScreen() {
  const router = useRouter();
  const { user, resendVerificationEmail, reloadUser, accountError } = useAuth();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    setBusy(true);
    setError(null);
    try {
      const refreshedUser = await reloadUser();
      if (refreshedUser?.emailVerified) {
        router.replace('/profile');
        return;
      }
      setNotice('Email is not verified yet. Open the verification link in your inbox, then check again.');
    } catch (reason) {
      setError((reason as Error).message || 'Could not refresh your account.');
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    setBusy(true);
    setError(null);
    try {
      const result = await resendVerificationEmail();
      setNotice(result.alreadyVerified ? 'Your email is already verified.' : 'A new verification email has been sent.');
    } catch (reason) {
      setError((reason as Error).message || 'Could not send the verification email.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthPage title="Verify your email" subtitle="Email verification is managed by the same Firebase account used on the website.">
      <ErrorMessage value={error || accountError} />
      {!user ? <Text style={styles.fieldHint}>Sign in to continue with email verification.</Text> : (
        <>
          <Text style={styles.infoText}>Account: {user.email || 'Email not available'}</Text>
          <Text style={styles.infoText}>Status: {user.emailVerified ? 'Verified' : 'Verification required'}</Text>
          {!user.emailVerified && <PrimaryButton label="Resend verification email" onPress={resend} loading={busy} />}
          <PrimaryButton label="I have verified my email" onPress={refresh} loading={busy} />
        </>
      )}
      {notice && <Text style={styles.successText}>{notice}</Text>}
      <TextAction label="Return to Profile" onPress={() => router.replace('/profile')} />
    </AuthPage>
  );
}

export function CompleteProfileScreen() {
  const router = useRouter();
  const {
    user, profile, needsProfileCompletion, completeProfile, completeBachelorProfile,
    loading, profileLoading,
  } = useAuth();
  const [phoneNumber, setPhoneNumber] = useState('+977 ');
  const [grade, setGrade] = useState('12');
  const [stream, setStream] = useState('science');
  const [fullName, setFullName] = useState('');
  const [currentCollege, setCurrentCollege] = useState('');
  const [selectedSemester, setSelectedSemester] = useState(1);
  const [previousEducation, setPreviousEducation] = useState('');
  const [previousCollege, setPreviousCollege] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isBachelors = isMobileBachelorProfile(profile);
  const needsPhone = needsProfileCompletion;

  useEffect(() => {
    if (profile?.phoneNumber) setPhoneNumber(profile.phoneNumber);
    if (profile?.preferences?.targetGrade) setGrade(profile.preferences.targetGrade);
    if (profile?.preferences?.targetStream) setStream(profile.preferences.targetStream);
    if (profile?.fullName || profile?.displayName) setFullName(profile.fullName || profile.displayName);
    if (profile?.currentCollege || profile?.education?.currentSchool) {
      setCurrentCollege(profile.currentCollege || profile.education?.currentSchool || '');
    }
    if (profile?.selectedSemester || profile?.preferences?.bachelorSemester) {
      setSelectedSemester(profile.selectedSemester || profile.preferences?.bachelorSemester || 1);
    }
    if (profile?.previousEducation) setPreviousEducation(profile.previousEducation);
    if (profile?.previousCollege) setPreviousCollege(profile.previousCollege);
  }, [profile]);

  const submitSchool = async () => {
    setBusy(true);
    setError(null);
    try {
      await completeProfile(phoneNumber, grade, stream);
      router.replace('/profile');
    } catch (reason) {
      setError((reason as Error).message || 'Could not save your profile.');
    } finally {
      setBusy(false);
    }
  };

  const submitBachelor = async () => {
    setBusy(true);
    setError(null);
    try {
      await completeBachelorProfile({
        fullName,
        phoneNumber,
        currentCollege,
        selectedSemester,
        previousEducation: previousEducation.trim() || undefined,
        previousCollege: previousCollege.trim() || undefined,
      });
      router.replace('/profile');
    } catch (reason) {
      setError((reason as Error).message || 'Could not save your CSIT profile.');
    } finally {
      setBusy(false);
    }
  };

  const selectedSemesterTitle = BACHELOR_SEMESTERS.find((semester) => semester.semesterNumber === selectedSemester)?.title || `Semester ${selectedSemester}`;

  return (
    <AuthPage
      title={isBachelors ? "Complete your B.Sc. CSIT profile" : 'Complete your student profile'}
      subtitle={isBachelors
        ? 'Add the required student details used by your existing CSIT website profile. Your saved CSIT study state will be preserved.'
        : 'Add the required mobile number and confirm your academic preferences. Existing profile fields are preserved.'}
    >
      <ErrorMessage value={error} />
      {!user && !loading && <Text style={styles.fieldHint}>Please sign in to complete a profile.</Text>}
      {(loading || profileLoading) && <ActivityIndicator color={THEME.colors.accent} />}
      {user && !profileLoading && (
        <>
          <Text style={styles.infoText}>{profile?.displayName || user.displayName || 'Student'} · {user.email}</Text>
          {isBachelors ? (
            <>
              <Field label="Full name" value={fullName} onChangeText={setFullName} autoComplete="name" placeholder="Your full name" />
              <PhoneField value={phoneNumber} onChange={setPhoneNumber} />
              <Field label="Currently studying college" value={currentCollege} onChangeText={setCurrentCollege} placeholder="Enter your college name" />
              <Text style={styles.fieldLabel}>Current semester (B.Sc. CSIT)</Text>
              <View style={styles.choiceRow}>
                {BACHELOR_SEMESTERS.map((semester) => (
                  <TouchableOpacity
                    key={semester.id}
                    onPress={() => setSelectedSemester(semester.semesterNumber)}
                    style={[styles.choice, selectedSemester === semester.semesterNumber && styles.choiceSelected]}
                  >
                    <Text style={[styles.choiceText, selectedSemester === semester.semesterNumber && styles.choiceTextSelected]}>
                      {semester.semesterNumber}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.fieldHint}>Selected: {selectedSemesterTitle}. The CSIT programme contains eight semesters.</Text>
              <Field
                label="Previous education (optional)"
                value={previousEducation}
                onChangeText={setPreviousEducation}
                placeholder={PREVIOUS_EDUCATION_SUGGESTIONS[0]}
              />
              <View style={styles.choiceRow}>
                {NEPAL_BACHELOR_COLLEGES.slice(0, 6).map((college) => (
                  <TouchableOpacity key={college} onPress={() => setCurrentCollege(college)} style={styles.choice}>
                    <Text style={styles.choiceText}>{college}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Field label="Previous college (optional)" value={previousCollege} onChangeText={setPreviousCollege} placeholder="Previous college name" />
              <PrimaryButton
                label="Save CSIT profile"
                onPress={() => { void submitBachelor(); }}
                loading={busy}
                disabled={busy || !fullName.trim() || !phoneNumber.trim() || !currentCollege.trim()}
              />
            </>
          ) : (
            <>
              {needsPhone ? (
                <PhoneField value={phoneNumber} onChange={setPhoneNumber} />
              ) : (
                <Text style={styles.infoText}>Saved mobile number: {profile?.phoneNumber}</Text>
              )}
              <Text style={styles.fieldLabel}>Current class</Text>
              <View style={styles.choiceRow}>
                {['6', '7', '8', '9', '10', '11', '12'].map((value) => (
                  <TouchableOpacity key={value} onPress={() => setGrade(value)} style={[styles.choice, grade === value && styles.choiceSelected]}>
                    <Text style={[styles.choiceText, grade === value && styles.choiceTextSelected]}>{value}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              {(grade === '11' || grade === '12') && (
                <>
                  <Text style={styles.fieldLabel}>Study stream</Text>
                  <View style={styles.choiceRow}>
                    {HIGHER_SECONDARY_STREAMS.map((value) => (
                      <TouchableOpacity key={value} onPress={() => setStream(value)} style={[styles.choice, stream === value && styles.choiceSelected]}>
                        <Text style={[styles.choiceText, stream === value && styles.choiceTextSelected]}>{value.charAt(0).toUpperCase() + value.slice(1)}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              )}
              <PrimaryButton
                label="Save profile"
                onPress={() => { void submitSchool(); }}
                loading={busy}
                disabled={busy || (!needsPhone && grade === (profile?.preferences?.targetGrade || grade) && stream === (profile?.preferences?.targetStream || stream))}
              />
            </>
          )}
        </>
      )}
      <TextAction label="Back to Profile" onPress={() => router.replace('/profile')} />
    </AuthPage>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: THEME.colors.background },
  pageContent: { flexGrow: 1, justifyContent: 'center', padding: 20, paddingBottom: 40 },
  brandMark: { width: 48, height: 48, borderRadius: 24, backgroundColor: THEME.colors.accentSoft, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 10 },
  brandInitials: { color: THEME.colors.accent, fontSize: 25, fontWeight: '800' },
  brandName: { textAlign: 'center', color: THEME.colors.textSecondary, fontSize: 12, fontWeight: '700', marginBottom: 24 },
  pageTitle: { color: THEME.colors.textPrimary, fontSize: 26, fontWeight: '800', textAlign: 'center' },
  pageSubtitle: { color: THEME.colors.textSecondary, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 8, marginBottom: 20 },
  card: { padding: 18, borderRadius: THEME.borderRadius.xl, backgroundColor: THEME.colors.canvas, borderWidth: 1, borderColor: THEME.colors.border, gap: 12, ...THEME.shadows.card },
  field: { gap: 6 },
  fieldLabel: { color: THEME.colors.textPrimary, fontSize: 12, fontWeight: '700', marginBottom: 2 },
  fieldHint: { color: THEME.colors.textMuted, fontSize: 11, lineHeight: 16 },
  input: { minHeight: 46, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: THEME.borderRadius.md, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#FFFFFF', color: THEME.colors.textPrimary, fontSize: 14 },
  phoneRow: { flexDirection: 'row', gap: 8 },
  countryButton: { minHeight: 46, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: THEME.borderRadius.md, paddingHorizontal: 10, justifyContent: 'center', maxWidth: '47%' },
  countryButtonText: { color: THEME.colors.textPrimary, fontSize: 11, fontWeight: '700' },
  countryCodeText: { color: THEME.colors.textMuted, fontSize: 11 },
  phoneInput: { flex: 1, minWidth: 0 },
  primaryButton: { minHeight: 48, borderRadius: THEME.borderRadius.full, backgroundColor: THEME.colors.accent, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, marginTop: 4 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  buttonDisabled: { opacity: 0.45 },
  textAction: { alignSelf: 'center', paddingHorizontal: 12, paddingVertical: 8 },
  textActionText: { color: THEME.colors.accent, fontSize: 12, fontWeight: '700' },
  errorBox: { backgroundColor: THEME.colors.coralSoft, borderColor: THEME.colors.coral, borderWidth: 1, padding: 11, borderRadius: THEME.borderRadius.md },
  errorText: { color: '#9F1239', fontSize: 12, lineHeight: 17 },
  successText: { color: '#166534', fontSize: 12, lineHeight: 17, backgroundColor: '#ECFDF5', borderRadius: THEME.borderRadius.md, padding: 10 },
  infoText: { color: THEME.colors.textSecondary, fontSize: 12, lineHeight: 18 },
  choiceRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  choice: { borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, backgroundColor: THEME.colors.card },
  choiceSelected: { backgroundColor: THEME.colors.accentSoft, borderColor: THEME.colors.accent },
  choiceText: { color: THEME.colors.textSecondary, fontSize: 12, fontWeight: '600' },
  choiceTextSelected: { color: THEME.colors.accent, fontWeight: '800' },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  countryModal: { maxHeight: '80%', backgroundColor: THEME.colors.canvas, borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 20 },
  modalTitle: { fontSize: 17, color: THEME.colors.textPrimary, fontWeight: '800', marginBottom: 14 },
  countryOption: { paddingVertical: 13, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: THEME.colors.border, flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  countryOptionText: { color: THEME.colors.textPrimary, fontSize: 13 },
});
