import { useState } from 'react';
import {
  FormControl,
  FormLabel,
  TextField,
  IconButton,
  InputAdornment,
  Box,
  Typography
} from '@mui/material';
import { Controller, useFormState } from 'react-hook-form';
import { VisibilityOutlined, VisibilityOffOutlined } from '@mui/icons-material';
import type { FieldValues } from 'react-hook-form';
import type { FormPasswordProps } from './types/formTypes';

export default function FormPassword<FormValueT extends FieldValues>(
  props: FormPasswordProps<FormValueT>
) {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const { label, name, control, ...rest } = props;

  const { errors } = useFormState({ control });

  let passwordError;
  if ('password' in errors) {
    passwordError = errors['password'];
  }

  return (
    <FormControl
      fullWidth
      sx={{
        paddingBottom: { xs: 3 },
        '& .css-13nvzlm-MuiFormHelperText-root': {
          fontSize: '.813rem',
          ml: 0
        }
      }}
    >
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
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { isTouched, invalid } }) => (
          <TextField
            error={invalid && isTouched}
            id={name}
            type={!showPassword ? 'password' : 'text'}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? (
                        <VisibilityOutlined />
                      ) : (
                        <VisibilityOffOutlined />
                      )}
                    </IconButton>
                  </InputAdornment>
                )
              }
            }}
            {...field}
            {...rest}
            onChange={e => {
              field.onChange(e);
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                height: '3.2rem',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                border: '.094rem solid #EAECF0',
                background: '#FEFFFF',
                boxShadow: '0px 4px 4px 0px rgba(220, 220, 220, 0.02)',
                '.css-1d3z3hw-MuiOutlinedInput-notchedOutline': {
                  borderColor: 'transparent'
                }
              }
            }}
          />
        )}
      />
      {!!passwordError && (
        <Box>
          <Typography
            sx={{
              color: '#475467',
              fontSize: '0.75rem',
              fontWeight: 400,
              lineHeight: '1.08rem',
              letterSpacing: '-0.01125rem'
            }}
          >
            <span style={{ color: 'red' }}>
              {passwordError?.message?.toString()}
            </span>
          </Typography>
        </Box>
      )}
    </FormControl>
  );
}
