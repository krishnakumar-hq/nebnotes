import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { THEME } from '../theme';
import { MathRendererMobile, formatLatexToUnicode } from '../components/MathRendererMobile';
import { preetiToUnicode } from '../../../shared/utils/preetiToUnicode';

export const MathTestScreen: React.FC = () => {
  const [preetiText, setPreetiText] = useState('s]Gb| g]kfn sIff !@');
  const [customLatex, setCustomLatex] = useState('\\int_{0}^{\\pi} \\sin(x) dx = 2');

  const quadratic = 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}';
  const adiabatic = 'PV^\\gamma = \\text{constant} \\quad \\text{or} \\quad T_1 V_1^{\\gamma - 1} = T_2 V_2^{\\gamma - 1}';
  const determinant =
    '\\det(A) = \\begin{vmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{vmatrix}';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Title */}
      <View style={styles.card}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Mobile Math Engine QA</Text>
        </View>
        <Text style={styles.title}>Mathematical & Unicode Verification</Text>
        <Text style={styles.subtitle}>
          Textbook-quality typography for formulas, matrices, and Devanagari normalization on Android/iOS.
        </Text>
      </View>

      {/* Test Case 1: Quadratic Formula */}
      <View style={styles.card}>
        <Text style={styles.cardHeading}>1. Quadratic Formula</Text>
        <Text style={styles.cardDesc}>Roots of $ax^2 + bx + c = 0$:</Text>
        <MathRendererMobile content={quadratic} isBlock />
        <View style={styles.checkRow}>
          <Text style={styles.checkIcon}>✓</Text>
          <Text style={styles.checkText}>Radical overbar √(b² - 4ac) & stacked division</Text>
        </View>
      </View>

      {/* Test Case 2: Adiabatic Law */}
      <View style={styles.card}>
        <Text style={styles.cardHeading}>2. Adiabatic Gas Expansion</Text>
        <Text style={styles.cardDesc}>Thermodynamics reversible relation where $dQ = 0$:</Text>
        <MathRendererMobile content={adiabatic} isBlock />
        <View style={styles.checkRow}>
          <Text style={styles.checkIcon}>✓</Text>
          <Text style={styles.checkText}>Greek gamma superscript (PVᵞ = const)</Text>
        </View>
      </View>

      {/* Test Case 3: 3x3 Determinant */}
      <View style={styles.card}>
        <Text style={styles.cardHeading}>3. 3x3 Determinant Matrix</Text>
        <Text style={styles.cardDesc}>Determinant expansion by first row elements:</Text>
        <MathRendererMobile content={determinant} isBlock />
        <View style={styles.checkRow}>
          <Text style={styles.checkIcon}>✓</Text>
          <Text style={styles.checkText}>Aligned multi-row matrix determinant</Text>
        </View>
      </View>

      {/* Test Case 4: Formatted Journal Entry */}
      <View style={styles.card}>
        <Text style={styles.cardHeading}>4. Accounting Journal Entry</Text>
        <Text style={styles.cardDesc}>Class 12 Principles of Accounting Board Format:</Text>
        <View style={styles.journalBox}>
          <View style={styles.journalRow}>
            <Text style={styles.journalParticulars}>Bank A/c  ............................ Dr.</Text>
            <Text style={styles.journalAmount}>Rs. 3,00,000</Text>
          </View>
          <View style={styles.journalRow}>
            <Text style={[styles.journalParticulars, { paddingLeft: 16 }]}>
              To Share Allotment A/c
            </Text>
            <Text style={styles.journalAmount}>Rs. 3,00,000</Text>
          </View>
          <Text style={styles.journalNarration}>
            (Being allotment money received on 10,000 shares @ Rs. 30 per share)
          </Text>
        </View>
      </View>

      {/* Test Case 5: Preeti Normalizer */}
      <View style={styles.card}>
        <Text style={styles.cardHeading}>5. Preeti to Unicode Normalizer</Text>
        <TextInput
          value={preetiText}
          onChangeText={setPreetiText}
          style={styles.input}
          placeholder="Type Preeti text..."
        />
        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Unicode Devanagari Output:</Text>
          <Text style={styles.resultText}>{preetiToUnicode(preetiText)}</Text>
        </View>
      </View>

      {/* Test Case 6: Custom Formula Input */}
      <View style={styles.card}>
        <Text style={styles.cardHeading}>6. Custom LaTeX Live Preview</Text>
        <TextInput
          value={customLatex}
          onChangeText={setCustomLatex}
          style={styles.input}
          placeholder="Enter LaTeX..."
        />
        <MathRendererMobile content={customLatex} isBlock />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: THEME.colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  badge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: THEME.colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  cardHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 13,
    color: THEME.colors.textSecondary,
    marginBottom: 8,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    backgroundColor: '#F0FDF4',
    padding: 8,
    borderRadius: 6,
  },
  checkIcon: {
    color: '#16A34A',
    fontWeight: '700',
    fontSize: 12,
  },
  checkText: {
    fontSize: 12,
    color: '#15803D',
  },
  journalBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
  },
  journalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  journalParticulars: {
    fontSize: 13,
    fontFamily: 'monospace',
    color: THEME.colors.textPrimary,
  },
  journalAmount: {
    fontSize: 13,
    fontFamily: 'monospace',
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  journalNarration: {
    fontSize: 11,
    fontStyle: 'italic',
    color: THEME.colors.textSecondary,
    marginTop: 4,
    paddingLeft: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    fontFamily: 'monospace',
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
  },
  resultBox: {
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    padding: 10,
    marginTop: 4,
  },
  resultLabel: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginBottom: 2,
  },
  resultText: {
    fontSize: 16,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },
});
