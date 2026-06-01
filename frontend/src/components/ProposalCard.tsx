import React, { useMemo } from 'react';
import type { Proposal } from './type';
import { formatLedger, formatTokenAmount, truncateAddress } from '../utils/formatters';
import StatusBadge from './StatusBadge';

interface ProposalCardProps {
  proposal: Proposal;
  onClick?: (proposal: Proposal) => void;
}

const ProposalCard: React.FC<ProposalCardProps> = ({ proposal, onClick }) => {
  // Memoize formatted values to prevent unnecessary recalculations
  const formattedProposer = useMemo(() => truncateAddress(proposal.proposer), [proposal.proposer]);
  const formattedRecipient = useMemo(() => truncateAddress(proposal.recipient), [proposal.recipient]);
  const formattedAmount = useMemo(() => formatTokenAmount(proposal.amount), [proposal.amount]);
  const formattedCreatedAt = useMemo(() => formatLedger(proposal.createdAt), [proposal.createdAt]);
  const formattedUnlockTime = useMemo(() => proposal.unlockTime ? formatLedger(proposal.unlockTime) : null, [proposal.unlockTime]);

  return (
    <article
      tabIndex={0}
      role="button"
      onClick={() => onClick?.(proposal)}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onClick) {
          e.preventDefault();
          onClick(proposal);
        }
      }}
      aria-label={`Proposal #${proposal.id}, status: ${proposal.status}`}
      className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 p-4 transition-all duration-200 hover:border-gray-400 dark:hover:border-gray-500 hover:shadow-md dark:hover:shadow-purple-500/10 focus:outline-none focus:ring-2 focus:ring-purple-500/50 cursor-pointer hover:scale-[1.02]"
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Proposal #{proposal.id}</p>
        <StatusBadge status={proposal.status} />
      </div>

      <dl className="space-y-2 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-gray-500 dark:text-gray-400">Proposer</dt>
          <dd className="font-mono text-gray-700 dark:text-gray-200">{formattedProposer}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-gray-500 dark:text-gray-400">Recipient</dt>
          <dd className="font-mono text-gray-700 dark:text-gray-200">{formattedRecipient}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-gray-500 dark:text-gray-400">Amount</dt>
          <dd className="text-gray-900 dark:text-gray-100">{formattedAmount}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-gray-500 dark:text-gray-400">Created</dt>
          <dd className="text-gray-700 dark:text-gray-200">{formattedCreatedAt}</dd>
        </div>
        {formattedUnlockTime ? (
          <div className="flex justify-between gap-3">
            <dt className="text-gray-500 dark:text-gray-400">Unlock</dt>
            <dd className="text-gray-700 dark:text-gray-200">{formattedUnlockTime}</dd>
          </div>
        ) : null}
      </dl>

      {proposal.description ? (
        <p className="mt-3 line-clamp-2 text-xs text-gray-500 dark:text-gray-400">{proposal.description}</p>
      ) : null}
    </article>
  );
};

// Memoize to prevent unnecessary re-renders
export default React.memo(ProposalCard, (prevProps, nextProps) => {
  return (
    prevProps.proposal.id === nextProps.proposal.id &&
    prevProps.proposal.status === nextProps.proposal.status &&
    prevProps.proposal.approvals === nextProps.proposal.approvals &&
    prevProps.onClick === nextProps.onClick
  );
});
