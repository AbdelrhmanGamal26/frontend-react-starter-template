import { Field, FieldError, FieldLabel } from '../ui/field';
import { Textarea } from '../ui/textarea';

type Props = React.InputHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  invalid?: boolean;
  className?: string;
  labelClassName?: string;
  error?: { message?: string };
  textareaClassName?: string;
};

const TextareaField = ({
  invalid = false,
  id,
  name,
  label,
  error,
  className,
  placeholder,
  labelClassName,
  textareaClassName,
  ...rest
}: Props) => {
  return (
    <Field data-invalid={invalid} className={className}>
      {label && (
        <FieldLabel htmlFor={id || name} className={labelClassName}>
          {label}
        </FieldLabel>
      )}
      <Textarea
        id={id || name}
        autoComplete="off"
        aria-invalid={invalid}
        placeholder={placeholder}
        className={textareaClassName}
        {...rest}
      />
      {invalid && <FieldError errors={[error]} />}
    </Field>
  );
};

export default TextareaField;
