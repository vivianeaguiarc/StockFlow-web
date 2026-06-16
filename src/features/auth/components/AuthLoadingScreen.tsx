import { Spinner } from "@/components/ui";
import { cn } from "@/utils/cn";

export interface AuthLoadingScreenProps {
  label?: string;
  className?: string;
}

export function AuthLoadingScreen({
  label = "Verificando sessão",
  className,
}: AuthLoadingScreenProps) {
  return (
    <div
      className={cn(
        "flex min-h-screen flex-col items-center justify-center gap-4 bg-background",
        className,
      )}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <Spinner size="lg" label={label} />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
