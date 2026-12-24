export type StaticEditorContentRecord = {
  sourceIdentifier: string;
  type: 'note' | 'question' | 'csit-resource' | 'other';
  record: Record<string, unknown>;
};
