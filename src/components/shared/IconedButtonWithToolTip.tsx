import IconedButton from './IconedButton';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import type { IconedButtonProps } from './IconedButton';
import { useState } from 'react';

export type IconedButtonWithTooltipProps = IconedButtonProps & {
  tooltipText: string;
  isHidden?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

const IconedButtonWithTooltip: React.FC<IconedButtonWithTooltipProps> = ({
  onClick,
  tooltipText,
  isHidden = false,
  ...restProps
}) => {
  const [open, setOpen] = useState(false);

  if (isHidden) return null;

  return (
    <Tooltip open={open} onOpenChange={setOpen}>
      <TooltipTrigger asChild>
        <IconedButton
          {...restProps}
          onClick={(e) => {
            setOpen(true);
            onClick?.(e);
          }}
        />
      </TooltipTrigger>
      <TooltipContent>{tooltipText}</TooltipContent>
    </Tooltip>
  );
};

export default IconedButtonWithTooltip;
