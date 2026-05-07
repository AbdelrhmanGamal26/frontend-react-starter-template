import React from 'react';
import { cn } from '@/lib/tailwindUtils';
import { Button } from '../ui/button';

export type IconedButtonProps<T extends HTMLElement = HTMLElement> = React.ComponentPropsWithoutRef<
  typeof Button
> & {
  icon: React.ReactElement<React.SVGProps<T>>;
  color?: string;
};

const IconedButton = <T extends HTMLElement = HTMLElement>({
  icon,
  className,
  variant = 'white',
  color = 'text-primary hover:text-primary-dark',
  ...restProps
}: IconedButtonProps<T>) => {
  const clonedIcon = React.cloneElement(icon, {
    ...icon.props,
    className: cn(icon.props?.className, '!w-5 !h-5'),
  });

  return (
    <Button size="icon" variant={variant} className={cn(className, color)} {...restProps}>
      {clonedIcon}
    </Button>
  );
};

export default IconedButton;
