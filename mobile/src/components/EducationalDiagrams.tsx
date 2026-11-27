import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Svg, {
  Circle,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface DiagramSpec {
  id: string;
  title: string;
  caption: string;
  kind:
    | 'urea-connectivity'
    | 'na-k-pump-asset'
    | 'measurement-scale'
    | 'accuracy-precision'
    | 'homogeneity-pendulum'
    | 'rolling-incline'
    | 'limits-continuity'
    | 'tangent-normal';
}

const DiagramSvgCanvas: React.FC<{ kind: DiagramSpec['kind']; width: number }> = ({
  kind,
  width,
}) => {
  const height = Math.round(width * 0.62);

  if (kind === 'na-k-pump-asset') {
    return (
      <Image
        source={require('../../assets/diagrams/unit11-figure-11-6-na-k-pump.png')}
        style={{ width, height: Math.round(width * 0.68), borderRadius: 8 }}
        resizeMode="contain"
        accessibilityLabel="Sodium-potassium pump active transport diagram"
      />
    );
  }

  if (kind === 'urea-connectivity') {
    return (
      <Svg width={width} height={height} viewBox="0 0 360 220">
        <Rect x="0" y="0" width="360" height="220" rx="8" fill={THEME.colors.canvas} />
        <G stroke="#5A6660" strokeWidth="3.5" strokeLinecap="round">
          <Line x1="134" y1="110" x2="216" y2="110" />
          <Line x1="216" y1="102" x2="286" y2="102" />
          <Line x1="216" y1="118" x2="286" y2="118" />
          <Line x1="164" y1="92" x2="113" y2="52" />
          <Line x1="164" y1="128" x2="113" y2="168" />
          <Line x1="105" y1="48" x2="58" y2="24" />
          <Line x1="105" y1="56" x2="58" y2="82" />
          <Line x1="105" y1="164" x2="58" y2="138" />
          <Line x1="105" y1="172" x2="58" y2="196" />
        </G>
        <G fontWeight="700" textAnchor="middle">
          <Circle cx="180" cy="110" r="24" fill="#FBF5E8" stroke={THEME.colors.saffron} strokeWidth="2" />
          <SvgText x="180" y="116" fontSize="19" fill="#8A621E">C</SvgText>
          <Circle cx="305" cy="110" r="22" fill="#FDF2F2" stroke={THEME.colors.error} strokeWidth="2" />
          <SvgText x="305" y="116" fontSize="19" fill={THEME.colors.error}>O</SvgText>
          <Circle cx="112" cy="50" r="22" fill={THEME.colors.primarySoft} stroke={THEME.colors.primary} strokeWidth="2" />
          <SvgText x="112" y="56" fontSize="18" fill={THEME.colors.primaryDark}>N</SvgText>
          <Circle cx="112" cy="170" r="22" fill={THEME.colors.primarySoft} stroke={THEME.colors.primary} strokeWidth="2" />
          <SvgText x="112" y="176" fontSize="18" fill={THEME.colors.primaryDark}>N</SvgText>
          <SvgText x="44" y="29" fontSize="15" fill={THEME.colors.textPrimary}>H</SvgText>
          <SvgText x="44" y="88" fontSize="15" fill={THEME.colors.textPrimary}>H</SvgText>
          <SvgText x="44" y="144" fontSize="15" fill={THEME.colors.textPrimary}>H</SvgText>
          <SvgText x="44" y="202" fontSize="15" fill={THEME.colors.textPrimary}>H</SvgText>
        </G>
      </Svg>
    );
  }

  if (kind === 'measurement-scale') {
    return (
      <Svg width={width} height={height} viewBox="0 0 360 220">
        <Rect x="0" y="0" width="360" height="220" rx="8" fill={THEME.colors.canvas} />
        {/* Metre stick comparison */}
        <SvgText x="24" y="34" fontSize="12" fontWeight="700" fill={THEME.colors.primaryDark}>
          Invariance Law: Q = n₁ × u₁ = n₂ × u₂
        </SvgText>
        <Rect x="24" y="54" width="300" height="24" rx="4" fill={THEME.colors.primarySoft} stroke={THEME.colors.primary} strokeWidth="1.5" />
        <Line x1="24" y1="54" x2="24" y2="78" stroke={THEME.colors.primaryDark} strokeWidth="2" />
        <Line x1="324" y1="54" x2="324" y2="78" stroke={THEME.colors.primaryDark} strokeWidth="2" />
        <SvgText x="174" y="70" fontSize="11" fontWeight="700" textAnchor="middle" fill={THEME.colors.primaryDark}>
          1.4 m (n = 1.4, u = m)
        </SvgText>

        <Rect x="24" y="102" width="300" height="24" rx="4" fill={THEME.colors.saffronSoft} stroke={THEME.colors.saffron} strokeWidth="1.5" />
        <Line x1="124" y1="102" x2="124" y2="107" stroke={THEME.colors.saffronDeep} strokeWidth="1.4" />
        <Line x1="124" y1="121" x2="124" y2="126" stroke={THEME.colors.saffronDeep} strokeWidth="1.4" />
        <Line x1="224" y1="102" x2="224" y2="107" stroke={THEME.colors.saffronDeep} strokeWidth="1.4" />
        <Line x1="224" y1="121" x2="224" y2="126" stroke={THEME.colors.saffronDeep} strokeWidth="1.4" />
        <SvgText x="174" y="118" fontSize="11" fontWeight="700" textAnchor="middle" fill={THEME.colors.saffronDeep}>
          140 cm (n = 140, u = cm)
        </SvgText>

        <Rect x="24" y="150" width="300" height="24" rx="4" fill={THEME.colors.surfaceMuted} stroke={THEME.colors.border} strokeWidth="1.5" />
        <SvgText x="174" y="166" fontSize="11" fontWeight="700" textAnchor="middle" fill={THEME.colors.textPrimary}>
          1400 mm (n = 1400, u = mm)
        </SvgText>

        <SvgText x="180" y="200" fontSize="11" textAnchor="middle" fill={THEME.colors.textSecondary}>
          Smaller unit u → Proportionally larger numerical magnitude n (n ∝ 1/u)
        </SvgText>
      </Svg>
    );
  }

  if (kind === 'accuracy-precision') {
    const panels = [
      { cx: 56, cy: 80, title: 'Accurate & Precise', pts: [[54, 78], [57, 81], [55, 80], [58, 79]] },
      { cx: 142, cy: 80, title: 'Precise Only', pts: [[154, 64], [156, 66], [153, 67], [155, 65]] },
      { cx: 228, cy: 80, title: 'Accurate Mean', pts: [[212, 74], [244, 86], [220, 94], [236, 66]] },
      { cx: 310, cy: 80, title: 'Neither', pts: [[292, 60], [326, 95], [295, 96], [322, 66]] },
    ];
    return (
      <Svg width={width} height={height} viewBox="0 0 365 210">
        <Rect x="0" y="0" width="365" height="210" rx="8" fill={THEME.colors.canvas} />
        {panels.map((p, idx) => (
          <G key={idx}>
            <Circle cx={p.cx} cy={p.cy} r="32" fill={THEME.colors.background} stroke={THEME.colors.border} strokeWidth="1.2" />
            <Circle cx={p.cx} cy={p.cy} r="18" fill="none" stroke={THEME.colors.primaryBorder} strokeWidth="1.2" />
            <Circle cx={p.cx} cy={p.cy} r="4" fill={THEME.colors.saffron} />
            {p.pts.map(([x, y], i) => (
              <Circle key={i} cx={x} cy={y} r="2.8" fill={THEME.colors.primaryDark} />
            ))}
            <SvgText x={p.cx} y={136} fontSize="9.5" fontWeight="700" textAnchor="middle" fill={THEME.colors.textPrimary}>
              {p.title}
            </SvgText>
          </G>
        ))}
        <SvgText x="182" y="176" fontSize="10.5" textAnchor="middle" fill={THEME.colors.textSecondary}>
          Accuracy = closeness to true value (centre) • Precision = tight repeatability
        </SvgText>
      </Svg>
    );
  }

  if (kind === 'homogeneity-pendulum') {
    return (
      <Svg width={width} height={height} viewBox="0 0 360 220">
        <Rect x="0" y="0" width="360" height="220" rx="8" fill={THEME.colors.canvas} />
        <Line x1="60" y1="26" x2="180" y2="26" stroke={THEME.colors.textPrimary} strokeWidth="3" />
        <Line x1="120" y1="26" x2="120" y2="150" stroke={THEME.colors.primaryBorder} strokeWidth="1.4" strokeDasharray="4 3" />
        <Line x1="120" y1="26" x2="165" y2="142" stroke={THEME.colors.primary} strokeWidth="2" />
        <Circle cx="165" cy="142" r="13" fill={THEME.colors.saffronSoft} stroke={THEME.colors.saffron} strokeWidth="2" />
        <SvgText x="165" y="146" fontSize="11" fontWeight="700" textAnchor="middle" fill={THEME.colors.saffronDeep}>m</SvgText>
        <SvgText x="150" y="84" fontSize="12" fontWeight="700" fill={THEME.colors.primaryDark}>l</SvgText>
        <SvgText x="128" y="64" fontSize="11" fill={THEME.colors.textSecondary}>θ</SvgText>
        <Rect x="200" y="42" width="140" height="122" rx="8" fill={THEME.colors.primarySoft} stroke={THEME.colors.primaryBorder} strokeWidth="1" />
        <SvgText x="270" y="68" fontSize="12" fontWeight="700" textAnchor="middle" fill={THEME.colors.primaryDark}>
          T = 2π √(l / g)
        </SvgText>
        <SvgText x="270" y="96" fontSize="10.5" textAnchor="middle" fill={THEME.colors.textPrimary}>
          LHS: [T] = [M⁰ L⁰ T¹]
        </SvgText>
        <SvgText x="270" y="118" fontSize="10.5" textAnchor="middle" fill={THEME.colors.textPrimary}>
          RHS: √([L] / [LT⁻²])
        </SvgText>
        <SvgText x="270" y="140" fontSize="11" fontWeight="700" textAnchor="middle" fill={THEME.colors.primary}>
          = √[T²] = [T] ✓
        </SvgText>
      </Svg>
    );
  }

  if (kind === 'rolling-incline') {
    return (
      <Svg width={width} height={height} viewBox="0 0 360 220">
        <Rect x="0" y="0" width="360" height="220" rx="8" fill={THEME.colors.canvas} />
        {/* Inclined plane */}
        <Polygon points="40,180 300,180 300,60" fill={THEME.colors.surfaceMuted} stroke={THEME.colors.textPrimary} strokeWidth="1.8" />
        <SvgText x="82" y="172" fontSize="12" fontWeight="700" fill={THEME.colors.primaryDark}>θ</SvgText>
        <SvgText x="312" y="126" fontSize="12" fontWeight="700" fill={THEME.colors.textSecondary}>h</SvgText>
        {/* Rolling cylinder/sphere */}
        <Circle cx="188" cy="86" r="24" fill={THEME.colors.primarySoft} stroke={THEME.colors.primary} strokeWidth="2.2" />
        <Circle cx="188" cy="86" r="3" fill={THEME.colors.saffron} />
        {/* Force vectors */}
        <Line x1="188" y1="86" x2="188" y2="146" stroke={THEME.colors.error} strokeWidth="2" />
        <SvgText x="195" y="144" fontSize="11" fontWeight="700" fill={THEME.colors.error}>Mg</SvgText>
        <Line x1="168" y1="98" x2="120" y2="120" stroke={THEME.colors.primaryDark} strokeWidth="2" />
        <SvgText x="108" y="114" fontSize="10.5" fontWeight="700" fill={THEME.colors.primaryDark}>a = g sinθ / (1 + k²/R²)</SvgText>
        <Line x1="205" y1="104" x2="232" y2="91" stroke={THEME.colors.saffronDeep} strokeWidth="2" />
        <SvgText x="236" y="88" fontSize="10.5" fontWeight="700" fill={THEME.colors.saffronDeep}>f_s</SvgText>
      </Svg>
    );
  }

  if (kind === 'limits-continuity') {
    return (
      <Svg width={width} height={height} viewBox="0 0 360 220">
        <Rect x="0" y="0" width="360" height="220" rx="8" fill={THEME.colors.canvas} />
        <Line x1="40" y1="176" x2="320" y2="176" stroke={THEME.colors.textMuted} strokeWidth="1.4" />
        <Line x1="70" y1="24" x2="70" y2="196" stroke={THEME.colors.textMuted} strokeWidth="1.4" />
        <Path d="M 80 156 Q 170 96 290 48" fill="none" stroke={THEME.colors.primary} strokeWidth="2.4" />
        <Line x1="186" y1="92" x2="186" y2="176" stroke={THEME.colors.saffron} strokeWidth="1.4" strokeDasharray="4 3" />
        <Line x1="70" y1="92" x2="186" y2="92" stroke={THEME.colors.saffron} strokeWidth="1.4" strokeDasharray="4 3" />
        <Circle cx="186" cy="92" r="5" fill={THEME.colors.canvas} stroke={THEME.colors.primary} strokeWidth="2.4" />
        <Circle cx="186" cy="64" r="4" fill={THEME.colors.saffron} />
        <SvgText x="186" y="192" fontSize="11" fontWeight="700" textAnchor="middle" fill={THEME.colors.textPrimary}>x = a</SvgText>
        <SvgText x="52" y="95" fontSize="11" fontWeight="700" textAnchor="end" fill={THEME.colors.primaryDark}>L</SvgText>
        <SvgText x="200" y="68" fontSize="10.5" fill={THEME.colors.saffronDeep}>f(a) ≠ L (Removable discontinuity)</SvgText>
      </Svg>
    );
  }

  // tangent-normal
  return (
    <Svg width={width} height={height} viewBox="0 0 360 220">
      <Rect x="0" y="0" width="360" height="220" rx="8" fill={THEME.colors.canvas} />
      <Line x1="36" y1="180" x2="324" y2="180" stroke={THEME.colors.textMuted} strokeWidth="1.4" />
      <Line x1="66" y1="22" x2="66" y2="196" stroke={THEME.colors.textMuted} strokeWidth="1.4" />
      <Path d="M 84 166 Q 186 150 284 42" fill="none" stroke={THEME.colors.primary} strokeWidth="2.4" />
      {/* Tangent line at P(186, 114) */}
      <Line x1="112" y1="168" x2="262" y2="60" stroke={THEME.colors.saffronDeep} strokeWidth="1.8" />
      {/* Normal line perpendicular */}
      <Line x1="146" y1="58" x2="228" y2="172" stroke={THEME.colors.textSecondary} strokeWidth="1.5" strokeDasharray="4 3" />
      <Circle cx="186" cy="114" r="4.5" fill={THEME.colors.primary} />
      <SvgText x="195" y="110" fontSize="11" fontWeight="700" fill={THEME.colors.textPrimary}>P(x₁, y₁)</SvgText>
      <SvgText x="264" y="64" fontSize="10.5" fontWeight="700" fill={THEME.colors.saffronDeep}>Tangent (m = dy/dx)</SvgText>
      <SvgText x="232" y="168" fontSize="10.5" fill={THEME.colors.textSecondary}>Normal (-1/m)</SvgText>
    </Svg>
  );
};

/**
 * Accessible Educational Figure block with Tap-to-Enlarge full-screen inspection modal.
 */
export const EducationalFigureCard: React.FC<{ diagram: DiagramSpec }> = ({ diagram }) => {
  const [expanded, setExpanded] = useState(false);
  const inlineWidth = Math.min(SCREEN_WIDTH - 64, 340);
  const modalWidth = Math.min(SCREEN_WIDTH - 72, 420);

  return (
    <View style={styles.figureWrap}>
      <View style={styles.figureTopBar}>
        <View style={{ flex: 1 }}>
          <Text style={styles.figureEyebrow}>EDUCATIONAL FIGURE</Text>
          <Text style={styles.figureTitle}>{diagram.title}</Text>
        </View>
        <TouchableOpacity
          onPress={() => setExpanded(true)}
          style={styles.zoomBtn}
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityLabel={`Enlarge diagram ${diagram.title}`}
        >
          <Feather name="maximize-2" size={14} color={THEME.colors.primary} />
          <Text style={styles.zoomBtnText}>Enlarge</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => setExpanded(true)}
        activeOpacity={0.9}
        style={styles.figureCanvasBox}
      >
        <DiagramSvgCanvas kind={diagram.kind} width={inlineWidth} />
      </TouchableOpacity>

      <Text style={styles.figureCaption}>{diagram.caption}</Text>

      <Modal
        visible={expanded}
        transparent
        animationType="none"
        onRequestClose={() => setExpanded(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle} numberOfLines={2}>
                {diagram.title}
              </Text>
              <TouchableOpacity
                onPress={() => setExpanded(false)}
                style={styles.modalCloseBtn}
                accessibilityRole="button"
                accessibilityLabel="Close diagram view"
              >
                <Feather name="x" size={20} color={THEME.colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator
              contentContainerStyle={styles.modalCanvasScroll}
            >
              <DiagramSvgCanvas kind={diagram.kind} width={modalWidth} />
            </ScrollView>
            <Text style={styles.modalCaption}>{diagram.caption}</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  figureWrap: {
    marginVertical: 12,
    padding: 12,
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
  },
  figureTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  figureEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.colors.saffronDeep,
    letterSpacing: 0.7,
  },
  figureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 1,
  },
  zoomBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: THEME.borderRadius.xs,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
    backgroundColor: THEME.colors.canvas,
  },
  zoomBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.primary,
  },
  figureCanvasBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  figureCaption: {
    fontSize: 12,
    lineHeight: 18,
    color: THEME.colors.textSecondary,
    marginTop: 8,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(26, 29, 26, 0.78)',
    justifyContent: 'center',
    padding: 16,
  },
  modalSheet: {
    backgroundColor: THEME.colors.canvas,
    borderRadius: THEME.borderRadius.md,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  modalTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  modalCloseBtn: {
    width: 38,
    height: 38,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCanvasScroll: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  modalCaption: {
    fontSize: 13,
    lineHeight: 20,
    color: THEME.colors.textSecondary,
    marginTop: 10,
  },
});
