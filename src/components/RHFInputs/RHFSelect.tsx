import { Controller, useFormContext } from 'react-hook-form';
import SelectField from '../shared/SelectField';
import { Field, FieldError } from '../ui/field';

type Props = React.ComponentPropsWithoutRef<typeof SelectField> & {
  label?: string;
  name: string;
  fieldClassName?: string;
};

const RHFSelect = ({ name, fieldClassName, ...rest }: Props) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value, ...field }, fieldState }) => (
        <Field className={fieldClassName}>
          <SelectField name={name} value={value} onValueChange={onChange} {...field} {...rest} />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};

export default RHFSelect;
