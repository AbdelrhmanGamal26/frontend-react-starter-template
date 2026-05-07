import { cn } from '@/lib/tailwindUtils';
import { Loader2 } from 'lucide-react';

type Props = {
  className?: string;
};

const LoadingSpinner = ({ className }: Props) => {
  return <Loader2 className={cn(className, 'h-5 w-5 animate-spin text-primary')} />;
};

export default LoadingSpinner;
