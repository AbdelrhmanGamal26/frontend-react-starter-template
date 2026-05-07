import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = {
  message?: string;
  errorCode?: string;
  retry?: boolean;
  retryAction?: () => void;
};

const ErrorScreen = ({
  message,
  errorCode,
  retry = true,
  retryAction = () => window.location.reload(),
}: Props) => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background">
      <AlertTriangle className="h-14 w-14 text-destructive" />
      {errorCode && (
        <p className="mt-2 max-w-sm text-center text-muted-foreground text-5xl font-bold">
          {errorCode}
        </p>
      )}
      <p className="mt-4 max-w-sm text-center text-muted-foreground font-medium">{message}</p>
      {retry && (
        <Button variant="destructive" onClick={retryAction} className="mt-6">
          Retry
        </Button>
      )}
    </div>
  );
};

export default ErrorScreen;
