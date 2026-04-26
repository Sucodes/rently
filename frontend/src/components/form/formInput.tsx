import React from 'react';
import { FormControl, FormLabel, TextField } from '@mui/material';
import { Controller } from 'react-hook-form';
import type { FieldValues, ControllerRenderProps } from 'react-hook-form';
import type { FormControlProps } from './types/formTypes';

export default function FormInput<FormValueT extends FieldValues>(
  props: FormControlProps<FormValueT>
) {
  const {
    label,
    name,
    control,
    type = 'text',
    ...rest
  } = props;

  const handleFormInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    hookFormCallback: ControllerRenderProps['onChange']
  ) => {
    const value = event.target.value;
    hookFormCallback(value);
  };

  return (
    <FormControl
      fullWidth
      sx={{
        paddingBottom: { xs: 3 },
        '& .css-13nvzlm-MuiFormHelperText-root': {
          fontSize: '0.81rem',
          ml: 0
        }
      }}
    >
      <FormLabel
        htmlFor={name}
        sx={{
          fontSize: '0.75rem',
          mb: '0.25rem'
        }}
      >
        {label}
      </FormLabel>
      <Controller
        name={name}
        control={control}
        render={({
          field: { onChange: onFieldChange, ...restOfField },
          fieldState: { error, isTouched, invalid }
        }) => (
          <TextField
            error={invalid && isTouched}
            id={name}
            type={type}
            helperText={error?.message}
            {...restOfField}
            {...rest}
            onChange={e => {
              handleFormInputChange(e, onFieldChange);
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                height: '3.2rem',
                borderRadius: '0.5rem',
                border: '.094rem solid #EAECF0',
                background: '#FEFFFF',
                boxShadow: '0px 4px 4px 0px rgba(220, 220, 220, 0.02)',
                '.css-1d3z3hw-MuiOutlinedInput-notchedOutline': {
                  borderColor: 'transparent'
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#1671D9',
                  boxShadow: '0px 4px 4px 0px rgba(22, 113, 217, 0.2)'
                }
              }
            }}
          />
        )}
      />
    </FormControl>
  );
}
