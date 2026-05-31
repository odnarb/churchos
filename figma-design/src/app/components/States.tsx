import { Inbox, AlertTriangle, WifiOff, ShieldAlert } from "lucide-react";

export function Skeleton({ className = "" }: { className?: string }) {
  return <span className={`block bg-[#EEF1F4] rounded animate-pulse ${className}`} aria-hidden="true" />;
}

export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5" role="status" aria-label="Loading…">
      <Skeleton className="h-4 w-1/3 mb-3" />
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={`h-3 ${i === lines - 1 ? "w-2/3" : "w-full"} mb-2`} />
      ))}
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5" role="status" aria-label="Loading…">
      <Skeleton className="h-8 w-8 rounded-full" />
      <div className="flex-1">
        <Skeleton className="h-3 w-1/2 mb-1.5" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  message,
  action,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  message?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-dashed border-[#E5E7EB] px-6 py-10 text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F7F9FB] text-[#9CA3AF] mb-3">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-[#2F2F2F]">{title}</h3>
      {message && <p className="mt-1 text-sm text-[#4B5563] max-w-sm mx-auto">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function DegradedBanner({ message = "Showing cached data — couldn't reach the server.", onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div
      role="status"
      className="flex items-start gap-2.5 rounded-xl border border-[#FCE3C2] bg-[#FFF4E5] px-3.5 py-2.5"
    >
      <WifiOff className="w-4 h-4 mt-0.5 text-[#C77A2C] shrink-0" />
      <div className="flex-1 text-sm text-[#7A4E1B]">{message}</div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-sm text-[#C77A2C] hover:text-[#7A4E1B] underline-offset-2 hover:underline"
        >
          Retry
        </button>
      )}
    </div>
  );
}

export function ErrorState({ title = "Something went wrong", message, onRetry }: { title?: string; message?: string; onRetry?: () => void }) {
  return (
    <div className="bg-white rounded-2xl border border-[#F8CECE] px-6 py-8 text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FDECEC] text-[#C84747] mb-3">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <h3 className="text-[#2F2F2F]">{title}</h3>
      {message && <p className="mt-1 text-sm text-[#4B5563] max-w-sm mx-auto">{message}</p>}
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-3 py-1.5 rounded-lg bg-[#4A90E2] text-white text-sm hover:bg-[#3A7BC8]"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function PermissionDenied({ message = "You don't have permission to view this." }: { message?: string }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] px-6 py-10 text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F1EAFB] text-[#7A5BB8] mb-3">
        <ShieldAlert className="w-5 h-5" />
      </div>
      <h3 className="text-[#2F2F2F]">Restricted</h3>
      <p className="mt-1 text-sm text-[#4B5563] max-w-sm mx-auto">{message}</p>
      <p className="mt-3 text-xs text-[#9CA3AF]">Ask a pastor if you believe you should have access.</p>
    </div>
  );
}
