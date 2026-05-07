import { useNavigate } from 'react-router-dom';
import IconedButtonWithTooltip, { IconedButtonWithTooltipProps } from './IconedButtonWithToolTip';

export type IconedLinkWithToolTipProps = IconedButtonWithTooltipProps & {
  to: string;
};

const IconedLinkWithToolTip: React.FC<IconedLinkWithToolTipProps> = ({ to, ...restProps }) => {
  const navigate = useNavigate();

  return <IconedButtonWithTooltip {...restProps} onClick={() => navigate(to)} />;
};

export default IconedLinkWithToolTip;
