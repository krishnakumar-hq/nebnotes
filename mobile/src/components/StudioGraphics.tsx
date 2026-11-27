import React from 'react';
import Svg, {
  Circle,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { THEME } from '../theme';

export type SubjectVisualDomain =
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'english'
  | 'nepali'
  | 'management'
  | 'computer'
  | 'general';

export function resolveSubjectDomain(subjectId: string, name: string): SubjectVisualDomain {
  const id = subjectId.toLowerCase();
  const n = name.toLowerCase();
  if (id.includes('math') || n.includes('math') || n.includes('गणित')) return 'math';
  if (id.includes('phy') || n.includes('physics') || n.includes('भौतिक')) return 'physics';
  if (id.includes('chem') || n.includes('chemistry') || n.includes('रसायन')) return 'chemistry';
  if (id.includes('bio') || n.includes('biology') || n.includes('जीव')) return 'biology';
  if (id.includes('cs') || id.includes('comp') || n.includes('computer')) return 'computer';
  if (id.includes('nep') || n.includes('nepali') || n.includes('नेपाली') || n.includes('sanskrit')) return 'nepali';
  if (id.includes('eng') || n.includes('english')) return 'english';
  if (
    id.includes('mgmt') ||
    id.includes('acc') ||
    id.includes('eco') ||
    id.includes('bst') ||
    id.includes('fin') ||
    id.includes('mkt') ||
    n.includes('account') ||
    n.includes('econom') ||
    n.includes('business') ||
    n.includes('hotel')
  ) {
    return 'management';
  }
  return 'general';
}

/**
 * Original editorial hero illustration for NEB Notes Nepal — Modern Learning Studio.
 * Combines an open study folio, mathematical parabola & axes, hexagonal molecular geometry,
 * and subtle Himalayan ridgeline geometry in Deep Forest Green, Warm Ivory, Charcoal, and Muted Saffron.
 */
export const HeroStudioIllustration: React.FC<{ width?: number; height?: number }> = ({
  width = 320,
  height = 148,
}) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 320 148">
      {/* Subtle architectural frame & warm ivory backdrop */}
      <Rect
        x="4"
        y="4"
        width="312"
        height="140"
        rx="12"
        fill={THEME.colors.surfaceMuted}
        stroke={THEME.colors.border}
        strokeWidth="1"
      />

      {/* Subtle geometric Himalayan ridge linework (restrained architectural contour) */}
      <Path
        d="M 18 96 L 68 58 L 104 78 L 158 34 L 212 76 L 252 50 L 302 96"
        fill="none"
        stroke={THEME.colors.primaryBorder}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Path
        d="M 134 53 L 158 46 L 182 53"
        fill="none"
        stroke={THEME.colors.saffron}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Left: Mathematical coordinate plane & parabola */}
      <G transform="translate(26, 30)">
        <Line x1="6" y1="54" x2="68" y2="54" stroke={THEME.colors.textMuted} strokeWidth="1.2" />
        <Line x1="37" y1="8" x2="37" y2="62" stroke={THEME.colors.textMuted} strokeWidth="1.2" />
        <Path
          d="M 12 16 Q 37 64 62 16"
          fill="none"
          stroke={THEME.colors.primary}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <Circle cx="37" cy="40" r="3" fill={THEME.colors.saffron} />
        <SvgText x="52" y="16" fontSize="9" fontWeight="700" fill={THEME.colors.textSecondary}>
          f(x)
        </SvgText>
      </G>

      {/* Right: Molecular hexagon lattice & wave orbital */}
      <G transform="translate(226, 26)">
        <Polygon
          points="36,8 56,20 56,42 36,54 16,42 16,20"
          fill={THEME.colors.canvas}
          stroke={THEME.colors.primary}
          strokeWidth="1.8"
        />
        <Circle cx="36" cy="31" r="9" fill="none" stroke={THEME.colors.saffron} strokeWidth="1.4" strokeDasharray="3 2" />
        <Circle cx="36" cy="8" r="2.8" fill={THEME.colors.primary} />
        <Circle cx="56" cy="42" r="2.8" fill={THEME.colors.primary} />
        <Circle cx="16" cy="42" r="2.8" fill={THEME.colors.saffron} />
      </G>

      {/* Center foreground: Open Study Folio / Textbook */}
      <G transform="translate(94, 62)">
        {/* Left page */}
        <Path
          d="M 6 14 Q 36 6 66 16 L 66 68 Q 36 58 6 66 Z"
          fill={THEME.colors.canvas}
          stroke={THEME.colors.textPrimary}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Right page */}
        <Path
          d="M 126 14 Q 96 6 66 16 L 66 68 Q 96 58 126 66 Z"
          fill={THEME.colors.canvas}
          stroke={THEME.colors.textPrimary}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Center spine bookmark */}
        <Line x1="66" y1="16" x2="66" y2="70" stroke={THEME.colors.primary} strokeWidth="1.8" />
        <Path d="M 66 16 L 73 16 L 73 36 L 69.5 32 L 66 36 Z" fill={THEME.colors.saffron} />

        {/* Ruled content lines on left page */}
        <Line x1="16" y1="26" x2="54" y2="29" stroke={THEME.colors.border} strokeWidth="1.6" strokeLinecap="round" />
        <Line x1="16" y1="36" x2="50" y2="39" stroke={THEME.colors.border} strokeWidth="1.6" strokeLinecap="round" />
        <Line x1="16" y1="46" x2="54" y2="49" stroke={THEME.colors.primaryMid} strokeWidth="1.8" strokeLinecap="round" />
        <Line x1="16" y1="55" x2="42" y2="57" stroke={THEME.colors.border} strokeWidth="1.6" strokeLinecap="round" />

        {/* Ruled formula/diagram lines on right page */}
        <Rect x="78" y="25" width="36" height="14" rx="2" fill={THEME.colors.primarySoft} stroke={THEME.colors.primaryBorder} strokeWidth="1" />
        <Line x1="78" y1="47" x2="114" y2="45" stroke={THEME.colors.border} strokeWidth="1.6" strokeLinecap="round" />
        <Line x1="78" y1="56" x2="104" y2="54" stroke={THEME.colors.border} strokeWidth="1.6" strokeLinecap="round" />
      </G>

      {/* Top crest badge dot */}
      <Circle cx="158" cy="24" r="3.5" fill={THEME.colors.saffron} />
    </Svg>
  );
};

/**
 * Compact geometric subject emblem with unified line weight and brand palette.
 */
export const SubjectEmblem: React.FC<{
  domain: SubjectVisualDomain;
  size?: number;
}> = ({ domain, size = 38 }) => {
  const stroke = THEME.colors.primary;
  const accent = THEME.colors.saffron;
  const muted = THEME.colors.textSecondary;

  return (
    <Svg width={size} height={size} viewBox="0 0 36 36">
      <Rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="9"
        fill={THEME.colors.primarySoft}
        stroke={THEME.colors.primaryBorder}
        strokeWidth="1"
      />
      {domain === 'math' && (
        <G>
          <Line x1="8" y1="26" x2="28" y2="26" stroke={muted} strokeWidth="1.4" strokeLinecap="round" />
          <Line x1="11" y1="9" x2="11" y2="28" stroke={muted} strokeWidth="1.4" strokeLinecap="round" />
          <Path d="M 12 24 Q 19 8 27 14" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          <Circle cx="20" cy="14" r="2.2" fill={accent} />
        </G>
      )}
      {domain === 'physics' && (
        <G>
          <Circle cx="18" cy="18" r="3" fill={accent} />
          <Path d="M 8 18 C 12 10, 24 10, 28 18 C 24 26, 12 26, 8 18 Z" fill="none" stroke={stroke} strokeWidth="1.6" />
          <Path d="M 18 8 C 25 12, 25 24, 18 28 C 11 24, 11 12, 18 8 Z" fill="none" stroke={stroke} strokeWidth="1.4" />
        </G>
      )}
      {domain === 'chemistry' && (
        <G>
          <Polygon
            points="18,8 26,12.5 26,21.5 18,26 10,21.5 10,12.5"
            fill="none"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <Circle cx="18" cy="17" r="3.8" fill="none" stroke={accent} strokeWidth="1.5" />
        </G>
      )}
      {domain === 'biology' && (
        <G>
          <Path d="M 12 9 C 12 15, 24 17, 24 27" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          <Path d="M 24 9 C 24 15, 12 17, 12 27" fill="none" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          <Line x1="13" y1="13" x2="23" y2="13" stroke={accent} strokeWidth="1.4" />
          <Line x1="13" y1="23" x2="23" y2="23" stroke={accent} strokeWidth="1.4" />
        </G>
      )}
      {(domain === 'english' || domain === 'nepali') && (
        <G>
          <Path
            d="M 8 11 Q 13 9 18 12 Q 23 9 28 11 L 28 25 Q 23 23 18 26 Q 13 23 8 25 Z"
            fill={THEME.colors.canvas}
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <Line x1="18" y1="12" x2="18" y2="26" stroke={accent} strokeWidth="1.5" />
          <Line x1="11" y1="16" x2="15" y2="16.5" stroke={muted} strokeWidth="1.3" strokeLinecap="round" />
          <Line x1="21" y1="16.5" x2="25" y2="16" stroke={muted} strokeWidth="1.3" strokeLinecap="round" />
        </G>
      )}
      {domain === 'management' && (
        <G>
          <Rect x="9" y="19" width="4" height="8" rx="1" fill={stroke} />
          <Rect x="16" y="14" width="4" height="13" rx="1" fill={stroke} />
          <Rect x="23" y="10" width="4" height="17" rx="1" fill={accent} />
          <Path d="M 9 15 L 17 11 L 25 8" fill="none" stroke={muted} strokeWidth="1.3" strokeLinecap="round" />
        </G>
      )}
      {domain === 'computer' && (
        <G>
          <Rect x="9" y="10" width="18" height="13" rx="2" fill={THEME.colors.canvas} stroke={stroke} strokeWidth="1.6" />
          <Path d="M 14 15 L 17 17 L 14 19" fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="19" y1="19" x2="23" y2="19" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <Line x1="14" y1="26" x2="22" y2="26" stroke={muted} strokeWidth="1.6" strokeLinecap="round" />
        </G>
      )}
      {domain === 'general' && (
        <G>
          <Circle cx="18" cy="18" r="8.5" fill="none" stroke={stroke} strokeWidth="1.6" />
          <Polygon points="18,12 20.5,18 18,24 15.5,18" fill={accent} />
        </G>
      )}
    </Svg>
  );
};

/**
 * Clean editorial empty-state emblem.
 */
export const EmptyStudioIllustration: React.FC = () => (
  <Svg width={72} height={72} viewBox="0 0 72 72">
    <Circle cx="36" cy="36" r="33" fill={THEME.colors.surfaceMuted} stroke={THEME.colors.border} strokeWidth="1" />
    <Path
      d="M 18 25 Q 27 21 36 26 Q 45 21 54 25 L 54 49 Q 45 45 36 50 Q 27 45 18 49 Z"
      fill={THEME.colors.canvas}
      stroke={THEME.colors.primary}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <Line x1="36" y1="26" x2="36" y2="50" stroke={THEME.colors.saffron} strokeWidth="1.8" />
    <Line x1="23" y1="33" x2="31" y2="34" stroke={THEME.colors.border} strokeWidth="1.6" strokeLinecap="round" />
    <Line x1="23" y1="39" x2="30" y2="40" stroke={THEME.colors.border} strokeWidth="1.6" strokeLinecap="round" />
    <Line x1="41" y1="34" x2="49" y2="33" stroke={THEME.colors.border} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);
