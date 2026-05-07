import { cn } from '@/lib/tailwindUtils';
import { useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

type Props = {
  className?: string;
  message?: string;
  disableScroll?: boolean;
  overlay?: boolean;
  onClick?: () => void;
  screenHeight?: boolean;
};

const LoadingScreen = ({
  onClick,
  className,
  overlay = true,
  screenHeight = true,
  disableScroll = true,
  message = 'Loading...',
}: Props) => {
  useEffect(() => {
    if (disableScroll) {
      document.documentElement.style.setProperty('overflow', 'hidden');
      return () => {
        document.documentElement.style.removeProperty('overflow');
      };
    }
  }, [disableScroll]);

  return (
    <div
      onClick={onClick}
      className={cn(
        className,
        overlay ? 'fixed top-0 left-0 right-0 bottom-0 bg-black/30 z-50' : 'bg-background',
        screenHeight ? 'h-screen' : 'h-full',
        'flex  w-full flex-col items-center justify-center',
      )}
    >
      <LoadingSpinner className="!h-14 !w-14" />
      <p className="mt-4 text-muted-foreground font-medium text-xl">{message}</p>
    </div>
  );
};

export default LoadingScreen;
