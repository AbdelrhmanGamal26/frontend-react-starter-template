import { Controller, useFormContext } from 'react-hook-form';
import InputField from '../shared/InputField';

type Props = React.ComponentPropsWithoutRef<typeof InputField>;

const RHFInput = ({ name, ...rest }: Props) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <InputField
          name={name}
          error={fieldState.error}
          invalid={fieldState.invalid}
          {...field}
          {...rest}
        />
      )}
    />
  );
};

export default RHFInput;
