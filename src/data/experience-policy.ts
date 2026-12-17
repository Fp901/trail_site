// Cancellations and refunds for the guided experiences (experience model, CLAUDE.md Part 19).
//
// Owner decision, 17 December 2026: "same as the previous site". This carries over the trail's
// refund policy (policies.ts) with the trail-only clauses taken out (rooms, single supplement, SADC
// rate, deposits) and "arrival" read as the date of the experience. The percentages, windows and
// refund timeframe are the previous site's; the operator should still have the wording reviewed
// before taking payment online (Phase 1b).
import { EXPERIENCE_MIN_AGE } from './experiences';

export const ADMIN_FEE_PCT = 5;
export const REFUND_NOTICE_DAYS = 45;

// The operator's promised reply time for a booking request (owner, 17 December 2026).
export const REPLY_TIME = 'within 1 working day';

export interface RefundTier {
  window: string;
  refund: string;
}

export const refundTiers: RefundTier[] = [
  {
    window: `${REFUND_NOTICE_DAYS} or more days before your experience`,
    refund: `Full refund, less a ${ADMIN_FEE_PCT}% administration fee`,
  },
  { window: `Fewer than ${REFUND_NOTICE_DAYS} days before, or no-show`, refund: 'No refund' },
];

export const policyClauses: { heading: string; body: string }[] = [
  {
    heading: 'Weather and safety',
    body: 'If we cancel or move your experience for weather, safety, fire, flood or access, you choose a free move to another date or a full refund.',
  },
  {
    heading: 'Changing your date',
    body: 'Ask as early as you can. Where a new date is available we move you instead of cancelling; otherwise the schedule above applies. Names in your group can change at no charge.',
  },
  {
    heading: 'Minimum age',
    body: `On a walk, every guest must be ${EXPERIENCE_MIN_AGE} or older on the day. A guest under ${EXPERIENCE_MIN_AGE} cannot walk, and no refund is given for that place. Game drives take all ages, with anyone under ${EXPERIENCE_MIN_AGE} accompanied by a parent or guardian.`,
  },
  {
    heading: 'Safety and conduct',
    body: 'Guests follow the trail guides’ instructions at all times, including the Two-Man Rule. A guest who puts themselves or others at risk may be removed without a refund.',
  },
  {
    heading: 'How refunds are paid',
    body: 'To the original payment method, normally within 10 business days. Bank, card and exchange charges are not refundable.',
  },
  {
    heading: 'Your rights',
    body: 'This policy is applied subject to the Consumer Protection Act 68 of 2008.',
  },
];
