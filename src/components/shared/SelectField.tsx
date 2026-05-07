import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

type Option = {
  value: string;
  label: string;
  disabled?: boolean;
};

type Props = React.ComponentPropsWithoutRef<typeof Select> & {
  triggerClassName?: string;
  options: Option[];
  placeholder?: string;
  selectLabel?: string;
  variant?: 'default' | 'white' | 'black' | 'primary';
};

const SelectField = ({
  options,
  placeholder,
  triggerClassName,
  selectLabel,
  variant,
  ...props
}: Props) => {
  return (
    <Select {...props}>
      <SelectTrigger variant={variant} className={triggerClassName}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="min-w-auto">
        <SelectGroup>
          {selectLabel && <SelectLabel>{selectLabel}</SelectLabel>}
          {options?.map(({ value, label, disabled }) => (
            <SelectItem key={value} value={value} disabled={disabled}>
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default SelectField;
