import { Field, FieldError, FieldLabel } from '../ui/field';
import { Input } from '../ui/input';

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  invalid?: boolean;
  className?: string;
  labelClassName?: string;
  error?: { message?: string };
};

const InputField = ({
  id,
  name,
  label,
  error,
  className,
  placeholder,
  labelClassName,
  invalid = false,
  ...rest
}: Props) => {
  return (
    <Field data-invalid={invalid} className={className}>
      {label && (
        <FieldLabel htmlFor={id || name} className={labelClassName}>
          {label}
        </FieldLabel>
      )}
      <Input
        id={id || name}
        aria-invalid={invalid}
        placeholder={placeholder}
        autoComplete="off"
        {...rest}
      />
      {invalid && <FieldError errors={[error]} />}
    </Field>
  );
};

export default InputField;
