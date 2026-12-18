interface SkeletonProps {
  className?: string;
}

export default function Skeleton({ className = "" }: SkeletonProps) {
  return <span aria-hidden="true" className={`skeleton block ${className}`} />;
}
