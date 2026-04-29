import {
  Box,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup
} from '@mui/material';
import { Controller, type FieldValues } from 'react-hook-form';
import type { FormRadioProps } from './types/formTypes';

export default function FormRadio<FormValueT extends FieldValues>(
  props: FormRadioProps<FormValueT>
) {
  const { label, control, name, radioData, ...rest } = props;

  return (
    <Controller
      rules={{ required: true }}
      control={control}
      name={name}
      render={({ field }) => (
        <Box sx={{ mb: '1rem' }}>
          <FormLabel
            htmlFor={name}
            sx={{
              fontSize: '0.75rem',
              fontWeight: 400,
              lineHeight: '1.05rem',
              letterSpacing: '-0.015rem',
              mb: '0.25rem'
            }}
          >
            {label}
          </FormLabel>
          <RadioGroup row {...field} {...rest}>
            {radioData.map((element, index) => {
              return (
                <FormControlLabel
                  key={index}
                  value={element.value}
                  control={
                    <Radio
                      sx={{
                        color: '#fff',
                        width: '1rem',
                        height: '1rem',
                        border: '.094rem solid #D0D5DD',
                        ml: '.75rem',
                        gap: '5rem'
                      }}
                    />
                  }
                  onClick={() => field.onChange(element.value)}
                  label={element.heading}
                  labelPlacement="end"
                  {...rest}
                  sx={{
                    '& .MuiFormControlLabel-label': {
                      color: ' rgba(0, 0, 0, 0.6)',
                      ml: '0.5rem'
                    }
                  }}
                />
              );
            })}
          </RadioGroup>
        </Box>
      )}
    />
  );
}
