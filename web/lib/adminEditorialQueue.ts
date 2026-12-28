export interface EditorialQueueCounts {
  awaitingReview: number;
  awaitingPublish: number;
  drafts: number;
  total: number;
}

/**
 * Approval is not publication. Approved managed content stays private until a
 * separate owner-authorized Publish action changes its delivery status.
 */
export function getEditorialQueueCounts(
  items: readonly { status: string }[]
): EditorialQueueCounts {
  const reviewStatuses = new Set(['needs_review', 'pending_review', 'revision_requested']);
  let awaitingReview = 0;
  let awaitingPublish = 0;
  let drafts = 0;

  for (const item of items) {
    if (reviewStatuses.has(item.status)) awaitingReview += 1;
    if (item.status === 'approved_pending_publish' || item.status === 'verified') awaitingPublish += 1;
    if (item.status === 'draft') drafts += 1;
  }

  return { awaitingReview, awaitingPublish, drafts, total: items.length };
}
