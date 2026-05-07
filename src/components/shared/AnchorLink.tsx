import { cn } from '@/lib/tailwindUtils';

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: React.ReactNode;
  className?: string;
};

const AnchorLink = ({ title, href, className, children }: Props) => {
  return (
    <a
      href={href}
      target="_blank"
      title={title || href}
      rel="noopener noreferrer"
      className={cn(className, 'text-primary font-bold hover:!underline')}
    >
      {children}
    </a>
  );
};

export default AnchorLink;
