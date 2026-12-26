export interface EditorialQueueCounts {
  awaitingReview: number;
  drafts: number;
  total: number;
}

/**
 * Editorial submissions marked for revision still need an editor's attention.
 * Drafts remain visible in the workspace but are not counted as submitted work
 * awaiting review.
 */
export function getEditorialQueueCounts(
  items: readonly { status: string }[]
): EditorialQueueCounts {
  const reviewStatuses = new Set(['needs_review', 'pending_review', 'revision_requested']);
  let awaitingReview = 0;
  let drafts = 0;

  for (const item of items) {
    if (reviewStatuses.has(item.status)) awaitingReview += 1;
    if (item.status === 'draft') drafts += 1;
  }

  return { awaitingReview, drafts, total: items.length };
}
