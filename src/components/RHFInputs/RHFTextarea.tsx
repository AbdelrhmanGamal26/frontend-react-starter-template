import { Controller, useFormContext } from 'react-hook-form';
import TextareaField from '../shared/TextareaField';

type Props = React.InputHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

const RHFTextarea = ({ id, name, label, ...rest }: Props) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextareaField
          id={id}
          name={name}
          label={label}
          error={fieldState.error}
          invalid={fieldState.invalid}
          {...field}
          {...rest}
        />
      )}
    />
  );
};

export default RHFTextarea;
