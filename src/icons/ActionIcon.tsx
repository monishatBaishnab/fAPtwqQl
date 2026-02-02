export const ActionIcon = ({
  className = 'w-8 h-8',
}: {
  className?: string;
}) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M13 3L4 14h6l-1 7 9-11h-6l1-7z" />
  </svg>
);
