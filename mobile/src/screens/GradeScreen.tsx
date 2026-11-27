import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../theme';
import { mobileStore } from '../store';
import { useStoreHydrated } from '../hooks/useStoreState';
import { PageHeader, EmptyState, SectionHeader } from '../components/StudioUI';
import { SubjectEmblem, resolveSubjectDomain } from '../components/StudioGraphics';
import type { GradeId, StreamId } from '../../../shared';

interface GradeScreenProps {
  gradeId: string;
  initialStreamId?: string;
  onBack: () => void;
  onOpenSubject: (subjectId: string) => void;
}

export const GradeScreen: React.FC<GradeScreenProps> = ({
  gradeId,
  initialStreamId,
  onBack,
  onOpenSubject,
}) => {
  useStoreHydrated();
  const grade = mobileStore.getGradeById(gradeId);
  const isHigherSec = gradeId === '11' || gradeId === '12';
  const streams = useMemo(
    () => (isHigherSec ? mobileStore.getStreamsForGrade(gradeId) : []),
    [gradeId, isHigherSec]
  );

  const [selectedStream, setSelectedStream] = useState<string>(initialStreamId || 'all');

  const subjects = useMemo(
    () =>
      mobileStore.getSubjects(
        gradeId as GradeId,
        isHigherSec && selectedStream !== 'all' ? (selectedStream as StreamId) : undefined
      ),
    [gradeId, isHigherSec, selectedStream]
  );

  if (!grade) {
    return (
      <View style={styles.container}>
        <PageHeader title="Grade Not Found" onBack={onBack} />
        <View style={{ padding: 20 }}>
          <EmptyState
            title="Grade not available"
            description="Please choose a valid grade from Grades 6 to 12."
            actionLabel="Go Back"
            onAction={onBack}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <PageHeader eyebrow={grade.level} title={grade.name} onBack={onBack} />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.banner}>
          <Text style={styles.nepaliName}>{grade.nepaliName}</Text>
          <Text style={styles.gradeTitle}>{grade.name} Curriculum</Text>
          <Text style={styles.gradeDesc}>{grade.description}</Text>

          {isHigherSec ? (
            <View style={styles.streamSection}>
              <Text style={styles.streamLabel}>Select Stream</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.streamRow}
              >
                <TouchableOpacity
                  onPress={() => setSelectedStream('all')}
                  style={[styles.streamPill, selectedStream === 'all' && styles.streamPillActive]}
                >
                  <Text
                    style={[
                      styles.streamPillText,
                      selectedStream === 'all' && styles.streamPillTextActive,
                    ]}
                  >
                    All Streams
                  </Text>
                </TouchableOpacity>
                {streams.map((st) => {
                  const active = selectedStream === st.id;
                  return (
                    <TouchableOpacity
                      key={st.id}
                      onPress={() => setSelectedStream(st.id)}
                      style={[styles.streamPill, active && styles.streamPillActive]}
                    >
                      <Text style={[styles.streamPillText, active && styles.streamPillTextActive]}>
                        {st.name.replace(' Stream', '')}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          ) : null}
        </View>

        <View style={styles.listSection}>
          <SectionHeader
            eyebrow={`${subjects.length} SUBJECTS`}
            title="Available Subjects"
          />

          {subjects.length === 0 ? (
            <EmptyState
              title="No subjects for this filter"
              description="Switch back to All Streams to inspect available subjects."
              actionLabel="Show All Streams"
              onAction={() => setSelectedStream('all')}
            />
          ) : (
            subjects.map((sub) => {
              const count = mobileStore.getChapters(sub.id).length;
              return (
                <TouchableOpacity
                  key={sub.id}
                  onPress={() => onOpenSubject(sub.id)}
                  style={styles.subjectRow}
                  activeOpacity={0.75}
                >
                  <SubjectEmblem domain={resolveSubjectDomain(sub.id, sub.name)} size={42} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.subjectName}>{sub.name}</Text>
                    <Text style={styles.subjectMeta}>
                      {sub.nepaliName} • {sub.code} • {count} chapters
                    </Text>
                  </View>
                  <Feather name="chevron-right" size={18} color={THEME.colors.textMuted} />
                </TouchableOpacity>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  content: {
    paddingBottom: 40,
  },
  banner: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingVertical: 18,
    backgroundColor: THEME.colors.canvas,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  nepaliName: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.saffronDeep,
  },
  gradeTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 2,
  },
  gradeDesc: {
    fontSize: 13.5,
    lineHeight: 20,
    color: THEME.colors.textSecondary,
    marginTop: 6,
  },
  streamSection: {
    marginTop: 14,
  },
  streamLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  streamRow: {
    gap: 8,
  },
  streamPill: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: THEME.borderRadius.pill,
    backgroundColor: THEME.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  streamPillActive: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  streamPillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  streamPillTextActive: {
    color: THEME.colors.textInverse,
    fontWeight: '700',
  },
  listSection: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingTop: 20,
  },
  subjectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    marginBottom: 8,
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
  },
  subjectName: {
    fontSize: 15,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  subjectMeta: {
    fontSize: 12,
    lineHeight: 18,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
});
