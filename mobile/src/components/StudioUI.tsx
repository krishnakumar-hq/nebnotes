import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ViewStyle,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../theme';
import { EmptyStudioIllustration } from './StudioGraphics';
import { MathRendererMobile } from './MathRendererMobile';

/**
 * Top Brand Header used on Home and main discovery screens.
 * No login or sign-up button.
 */
export const BrandHeader: React.FC<{
  subtitle?: string;
  onPressSearch?: () => void;
  rightActionLabel?: string;
  onPressRightAction?: () => void;
}> = ({ subtitle, onPressSearch, rightActionLabel, onPressRightAction }) => {
  return (
    <View style={styles.brandHeader}>
      <View style={styles.brandIdentity}>
        <Image
          source={require('../../assets/neb-notes-logo.png')}
          style={styles.brandLogo}
          accessibilityLabel="NEB Notes Nepal Logo"
        />
        <View style={{ flex: 1 }}>
          <View style={styles.brandTitleRow}>
            <Text style={styles.brandTitle} numberOfLines={1}>
              NEB Notes Nepal
            </Text>
            <View style={styles.studioBadge}>
              <Text style={styles.studioBadgeText}>STUDIO</Text>
            </View>
          </View>
          {subtitle ? (
            <Text style={styles.brandSubtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      <View style={styles.headerActions}>
        {onPressSearch ? (
          <TouchableOpacity
            onPress={onPressSearch}
            style={styles.iconButton}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Search notes, subjects, and chapters"
          >
            <Feather name="search" size={18} color={THEME.colors.textPrimary} />
          </TouchableOpacity>
        ) : null}
        {rightActionLabel && onPressRightAction ? (
          <TouchableOpacity
            onPress={onPressRightAction}
            style={styles.headerPillBtn}
            activeOpacity={0.75}
            accessibilityRole="button"
          >
            <Text style={styles.headerPillBtnText}>{rightActionLabel}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

/**
 * Navigation Header for inner drill-down screens (Grade, Subject, Chapter, Search).
 */
export const PageHeader: React.FC<{
  title: string;
  eyebrow?: string;
  onBack: () => void;
  rightSlot?: React.ReactNode;
}> = ({ title, eyebrow, onBack, rightSlot }) => (
  <View style={styles.pageHeader}>
    <TouchableOpacity
      onPress={onBack}
      style={styles.backButton}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel="Go back"
    >
      <Feather name="arrow-left" size={20} color={THEME.colors.textPrimary} />
    </TouchableOpacity>
    <View style={styles.pageHeaderTitles}>
      {eyebrow ? (
        <Text style={styles.pageHeaderEyebrow} numberOfLines={1}>
          {eyebrow}
        </Text>
      ) : null}
      <Text style={styles.pageHeaderTitle} numberOfLines={1}>
        {title}
      </Text>
    </View>
    {rightSlot ? <View style={styles.pageHeaderRight}>{rightSlot}</View> : null}
  </View>
);

/**
 * Reusable Search Input Bar.
 */
export const SearchField: React.FC<{
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
  autoFocus?: boolean;
  onClear?: () => void;
}> = ({
  value,
  onChangeText,
  placeholder = 'Search grades, subjects, chapters, notes…',
  onSubmit,
  autoFocus = false,
  onClear,
}) => (
  <View style={styles.searchField}>
    <Feather name="search" size={16} color={THEME.colors.textMuted} />
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={THEME.colors.textMuted}
      style={styles.searchInput}
      returnKeyType="search"
      onSubmitEditing={onSubmit}
      autoFocus={autoFocus}
      autoCapitalize="none"
      autoCorrect={false}
    />
    {value.length > 0 ? (
      <TouchableOpacity
        onPress={() => {
          onChangeText('');
          onClear?.();
        }}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        accessibilityLabel="Clear search"
      >
        <Feather name="x" size={16} color={THEME.colors.textMuted} />
      </TouchableOpacity>
    ) : null}
  </View>
);

/**
 * Consistent editorial section header.
 */
export const SectionHeader: React.FC<{
  eyebrow?: string;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: ViewStyle;
}> = ({ eyebrow, title, actionLabel, onAction, style }) => (
  <View style={[styles.sectionHeader, style]}>
    <View style={{ flex: 1 }}>
      {eyebrow ? <Text style={styles.sectionEyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {actionLabel && onAction ? (
      <TouchableOpacity
        onPress={onAction}
        style={styles.sectionActionBtn}
        activeOpacity={0.75}
      >
        <Text style={styles.sectionActionText}>{actionLabel}</Text>
        <Feather name="chevron-right" size={14} color={THEME.colors.primary} />
      </TouchableOpacity>
    ) : null}
  </View>
);

export const PrimaryButton: React.FC<{
  label: string;
  onPress: () => void;
  icon?: keyof typeof Feather.glyphMap;
  disabled?: boolean;
  style?: ViewStyle;
}> = ({ label, onPress, icon, disabled, style }) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.8}
    style={[styles.primaryButton, disabled && styles.buttonDisabled, style]}
    accessibilityRole="button"
  >
    {icon ? <Feather name={icon} size={16} color={THEME.colors.textInverse} /> : null}
    <Text style={styles.primaryButtonText}>{label}</Text>
  </TouchableOpacity>
);

export const SecondaryButton: React.FC<{
  label: string;
  onPress: () => void;
  icon?: keyof typeof Feather.glyphMap;
  disabled?: boolean;
  style?: ViewStyle;
}> = ({ label, onPress, icon, disabled, style }) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.8}
    style={[styles.secondaryButton, disabled && styles.buttonDisabled, style]}
    accessibilityRole="button"
  >
    {icon ? <Feather name={icon} size={16} color={THEME.colors.primary} /> : null}
    <Text style={styles.secondaryButtonText}>{label}</Text>
  </TouchableOpacity>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, description, actionLabel, onAction }) => (
  <View style={styles.stateBox}>
    <EmptyStudioIllustration />
    <Text style={styles.stateTitle}>{title}</Text>
    <Text style={styles.stateDesc}>{description}</Text>
    {actionLabel && onAction ? (
      <SecondaryButton label={actionLabel} onPress={onAction} style={{ marginTop: 14 }} />
    ) : null}
  </View>
);

/**
 * Static loading indicator — strictly NO spinning / pulsing animations.
 */
export const LoadingState: React.FC<{ label?: string }> = ({
  label = 'Preparing response…',
}) => (
  <View style={styles.loadingBanner}>
    <View style={styles.loadingBarTrack}>
      <View style={styles.loadingBarFill} />
    </View>
    <Text style={styles.loadingText}>{label}</Text>
  </View>
);

export const ErrorState: React.FC<{
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}> = ({ title = 'Unable to complete request', message, onRetry, retryLabel = 'Try Again' }) => (
  <View style={styles.errorBox}>
    <View style={styles.errorHeaderRow}>
      <Feather name="alert-circle" size={16} color={THEME.colors.error} />
      <Text style={styles.errorTitle}>{title}</Text>
    </View>
    <Text style={styles.errorMessage}>{message}</Text>
    {onRetry ? (
      <TouchableOpacity onPress={onRetry} style={styles.errorRetryBtn} activeOpacity={0.8}>
        <Text style={styles.errorRetryText}>{retryLabel}</Text>
      </TouchableOpacity>
    ) : null}
  </View>
);

/**
 * Interactive MCQ Card conforming to AGENTS.md:
 * - Does not reveal the answer before an attempt.
 * - Accessible selection, Check Answer, Feedback, and Retry button.
 */
export const InteractiveMcqCard: React.FC<{
  numberLabel: string;
  question: string;
  choices: string[];
  acceptedAnswers: number[];
  explanation: string;
  fontSize?: number;
  figure?: React.ReactNode;
}> = ({
  numberLabel,
  question,
  choices,
  acceptedAnswers,
  explanation,
  fontSize = THEME.typography.sizes.base,
  figure,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect =
    checked && selectedIdx !== null && acceptedAnswers.includes(selectedIdx);

  const handleReset = () => {
    setSelectedIdx(null);
    setChecked(false);
  };

  return (
    <View style={styles.mcqBlock}>
      <Text style={styles.mcqLabel}>{numberLabel}</Text>
      <MathRendererMobile content={question} fontSize={fontSize} />
      {figure ? <View style={{ marginVertical: 8 }}>{figure}</View> : null}

      <View style={styles.mcqOptions}>
        {choices.map((choice, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const isPicked = selectedIdx === idx;
          const isAnswer = acceptedAnswers.includes(idx);

          let rowStyle: ViewStyle = styles.mcqOption;
          if (checked) {
            if (isAnswer) {
              rowStyle = { ...styles.mcqOption, ...styles.mcqOptionCorrect };
            } else if (isPicked) {
              rowStyle = { ...styles.mcqOption, ...styles.mcqOptionWrong };
            }
          } else if (isPicked) {
            rowStyle = { ...styles.mcqOption, ...styles.mcqOptionSelected };
          }

          return (
            <TouchableOpacity
              key={idx}
              disabled={checked}
              onPress={() => setSelectedIdx(idx)}
              style={rowStyle}
              activeOpacity={0.75}
              accessibilityRole="radio"
              accessibilityState={{ selected: isPicked, disabled: checked }}
            >
              <View
                style={[
                  styles.mcqKeyBadge,
                  isPicked && !checked && styles.mcqKeyBadgeSelected,
                  checked && isAnswer && styles.mcqKeyBadgeCorrect,
                ]}
              >
                <Text
                  style={[
                    styles.mcqKeyText,
                    ((isPicked && !checked) || (checked && isAnswer)) && {
                      color: THEME.colors.textInverse,
                    },
                  ]}
                >
                  {letter}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <MathRendererMobile content={choice} fontSize={Math.max(13.5, fontSize - 1)} />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.mcqActions}>
        {!checked ? (
          <TouchableOpacity
            disabled={selectedIdx === null}
            onPress={() => setChecked(true)}
            style={[
              styles.mcqCheckBtn,
              selectedIdx === null && styles.buttonDisabled,
            ]}
            activeOpacity={0.8}
          >
            <Text style={styles.mcqCheckBtnText}>Check Answer</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={handleReset}
            style={styles.mcqRetryBtn}
            activeOpacity={0.8}
          >
            <Feather name="rotate-ccw" size={14} color={THEME.colors.primary} />
            <Text style={styles.mcqRetryBtnText}>Try Again</Text>
          </TouchableOpacity>
        )}
      </View>

      {checked ? (
        <View
          style={[
            styles.mcqFeedback,
            isCorrect ? styles.mcqFeedbackCorrect : styles.mcqFeedbackWrong,
          ]}
        >
          <Text
            style={[
              styles.mcqFeedbackTitle,
              { color: isCorrect ? THEME.colors.success : THEME.colors.error },
            ]}
          >
            {isCorrect ? 'Correct' : 'Review Explanation'}
          </Text>
          {explanation ? (
            <MathRendererMobile
              content={explanation}
              fontSize={Math.max(13, fontSize - 1.5)}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  brandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingVertical: 12,
    backgroundColor: THEME.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  brandIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  brandLogo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    letterSpacing: -0.2,
  },
  studioBadge: {
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: THEME.borderRadius.xs,
  },
  studioBadgeText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: THEME.colors.primary,
    letterSpacing: 0.7,
  },
  brandSubtitle: {
    fontSize: 11.5,
    color: THEME.colors.textMuted,
    marginTop: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: THEME.borderRadius.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerPillBtn: {
    height: 38,
    paddingHorizontal: 12,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerPillBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.primary,
  },

  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingVertical: 12,
    backgroundColor: THEME.colors.canvas,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
    gap: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageHeaderTitles: {
    flex: 1,
  },
  pageHeaderEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  pageHeaderTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 1,
  },
  pageHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  searchField: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    paddingHorizontal: 14,
    minHeight: 46,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14.5,
    color: THEME.colors.textPrimary,
    paddingVertical: 10,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionEyebrow: {
    fontSize: THEME.typography.sizes.eyebrow,
    fontWeight: '700',
    color: THEME.colors.saffronDeep,
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: THEME.typography.sizes.lg,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    lineHeight: 24,
  },
  sectionActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingVertical: 4,
    paddingLeft: 8,
  },
  sectionActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.colors.primary,
  },

  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: THEME.touchTarget.buttonHeight,
    paddingHorizontal: 18,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.primary,
  },
  primaryButtonText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: THEME.colors.textInverse,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: THEME.touchTarget.buttonHeight,
    paddingHorizontal: 16,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
  },
  secondaryButtonText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: THEME.colors.primary,
  },
  buttonDisabled: {
    opacity: 0.45,
  },

  stateBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.borderLight,
    borderRadius: THEME.borderRadius.md,
  },
  stateTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 14,
    textAlign: 'center',
  },
  stateDesc: {
    fontSize: 13.5,
    color: THEME.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 6,
    maxWidth: 320,
  },

  loadingBanner: {
    padding: 14,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    borderRadius: THEME.borderRadius.sm,
    gap: 8,
  },
  loadingBarTrack: {
    height: 4,
    backgroundColor: THEME.colors.primaryBorder,
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingBarFill: {
    width: '62%',
    height: 4,
    backgroundColor: THEME.colors.primary,
  },
  loadingText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.primaryDark,
  },

  errorBox: {
    padding: 14,
    backgroundColor: THEME.colors.errorSoft,
    borderWidth: 1,
    borderColor: THEME.colors.errorBorder,
    borderRadius: THEME.borderRadius.sm,
    gap: 8,
  },
  errorHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  errorTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: THEME.colors.error,
  },
  errorMessage: {
    fontSize: 13,
    lineHeight: 19,
    color: THEME.colors.textPrimary,
  },
  errorRetryBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: THEME.borderRadius.xs,
    borderWidth: 1,
    borderColor: THEME.colors.errorBorder,
    backgroundColor: THEME.colors.canvas,
  },
  errorRetryText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.error,
  },

  mcqBlock: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  mcqLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  mcqOptions: {
    marginTop: 10,
    gap: 8,
  },
  mcqOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    minHeight: 46,
    borderRadius: THEME.borderRadius.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.canvas,
  },
  mcqOptionSelected: {
    borderColor: THEME.colors.primary,
    backgroundColor: THEME.colors.primarySoft,
  },
  mcqOptionCorrect: {
    borderColor: THEME.colors.success,
    backgroundColor: THEME.colors.successSoft,
  },
  mcqOptionWrong: {
    borderColor: THEME.colors.error,
    backgroundColor: THEME.colors.errorSoft,
  },
  mcqKeyBadge: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mcqKeyBadgeSelected: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  mcqKeyBadgeCorrect: {
    backgroundColor: THEME.colors.success,
    borderColor: THEME.colors.success,
  },
  mcqKeyText: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  mcqActions: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mcqCheckBtn: {
    paddingHorizontal: 16,
    height: 38,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mcqCheckBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.colors.textInverse,
  },
  mcqRetryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    height: 36,
    borderRadius: THEME.borderRadius.sm,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    backgroundColor: THEME.colors.canvas,
  },
  mcqRetryBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.primary,
  },
  mcqFeedback: {
    marginTop: 12,
    padding: 12,
    borderRadius: THEME.borderRadius.sm,
    borderLeftWidth: 3,
  },
  mcqFeedbackCorrect: {
    backgroundColor: THEME.colors.successSoft,
    borderLeftColor: THEME.colors.success,
  },
  mcqFeedbackWrong: {
    backgroundColor: THEME.colors.errorSoft,
    borderLeftColor: THEME.colors.error,
  },
  mcqFeedbackTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 4,
  },
});
