import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../theme';
import { mobileStore, SearchHit } from '../store';
import { PageHeader, SearchField, EmptyState } from '../components/StudioUI';

interface SearchScreenProps {
  onBack: () => void;
  onSelectHit: (hit: SearchHit) => void;
}

const KIND_LABELS: Record<SearchHit['kind'], string> = {
  grade: 'GRADE',
  subject: 'SUBJECT',
  chapter: 'CHAPTER',
  note: 'NOTES',
  question: 'QUESTION',
};

export const SearchScreen: React.FC<SearchScreenProps> = ({ onBack, onSelectHit }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (query.trim().length < 2) return [];
    return mobileStore.search(query);
  }, [query]);

  return (
    <View style={styles.container}>
      <PageHeader eyebrow="NEB NOTES ARCHIVE" title="Search Curriculum" onBack={onBack} />

      <View style={styles.searchWrap}>
        <SearchField
          value={query}
          onChangeText={setQuery}
          placeholder="Type grade, subject, chapter, formula, or topic…"
          autoFocus
        />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {query.trim().length < 2 ? (
          <EmptyState
            title="Search across Grades 6–12"
            description="Enter at least 2 characters to search grades, subjects, chapters, study notes, and solved questions stored offline."
          />
        ) : results.length === 0 ? (
          <EmptyState
            title="No matching results"
            description={`No curriculum records matched "${query.trim()}". Try a broader keyword such as Physics, Optics, Calculus, or Share Capital.`}
            actionLabel="Clear Search"
            onAction={() => setQuery('')}
          />
        ) : (
          <View>
            <Text style={styles.resultCount}>
              {results.length} matching {results.length === 1 ? 'result' : 'results'}
            </Text>
            <View style={styles.resultsList}>
              {results.map((hit) => (
                <TouchableOpacity
                  key={`${hit.kind}:${hit.id}`}
                  onPress={() => onSelectHit(hit)}
                  style={styles.hitRow}
                  activeOpacity={0.75}
                >
                  <View style={styles.kindTag}>
                    <Text style={styles.kindTagText}>{KIND_LABELS[hit.kind]}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.hitTitle} numberOfLines={2}>
                      {hit.title}
                    </Text>
                    <Text style={styles.hitSubtitle} numberOfLines={1}>
                      {hit.subtitle}
                    </Text>
                  </View>
                  <Feather name="chevron-right" size={16} color={THEME.colors.textMuted} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  searchWrap: {
    paddingHorizontal: THEME.spacing.screenMargin,
    paddingVertical: 12,
    backgroundColor: THEME.colors.canvas,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  content: {
    padding: THEME.spacing.screenMargin,
    paddingBottom: 40,
  },
  resultCount: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 10,
  },
  resultsList: {
    backgroundColor: THEME.colors.canvas,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    overflow: 'hidden',
  },
  hitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 13,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  kindTag: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: THEME.borderRadius.xs,
    backgroundColor: THEME.colors.primarySoft,
    borderWidth: 1,
    borderColor: THEME.colors.primaryBorder,
  },
  kindTagText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    letterSpacing: 0.5,
  },
  hitTitle: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },
  hitSubtitle: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
});
