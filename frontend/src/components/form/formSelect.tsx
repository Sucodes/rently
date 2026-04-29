import {
  SvgIcon,
  MenuItem,
  TextField,
  Typography,
  Box,
  type SelectChangeEvent,
  FormControl,
  FormLabel
} from '@mui/material';
import { Controller } from 'react-hook-form';
import type { FormSelectProps, FormSelectOption } from './types/formTypes';
import type { FieldValues } from 'react-hook-form';

export default function FormSelect<FormValueT extends FieldValues>({
  label,
  name,
  control,
  options,
  ...rest
}: FormSelectProps<FormValueT>) {
  const handleOnChange = (
    event: SelectChangeEvent<unknown>,
    onChange: (...event: unknown[]) => void
  ) => {
    const value = event.target.value as FormSelectOption['value'];
    onChange(value);
  };

  const Select = () => {
    return (
      <SvgIcon inheritViewBox>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          style={{ marginRight: '1rem' }}
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="#566474"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </SvgIcon>
    );
  };

  return (
    <FormControl
      fullWidth
      sx={{
        paddingBottom: {xs: 3},
        '& .css-13nvzlm-MuiFormHelperText-root': {
          fontSize: '.81rem',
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
          field: { onChange, value, ...otherProps },
          fieldState: { error, invalid, isTouched }
        }) => (
          <TextField
            id={name}
            select
            error={invalid && isTouched}
            type="text"
            helperText={error?.message}
            {...rest}
            {...otherProps}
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
            slotProps={{
              select: {
                IconComponent: Select,
                sx: {
                  color: '#667085'
                },
                MenuProps: {
                  sx: {
                    '& .MuiMenu-paper': {
                      borderRadius: '0rem 0rem 0.75rem 0.75rem',
                      backgroundColor: '#FFF',
                      boxShadow: '0px 4px 4px 0px rgba(22, 113, 217, 0.2)',
                      overflowY: 'auto',
                      maxHeight: '10rem'
                    }
                  }
                },
                multiple: false,
                onChange: e => {
                  handleOnChange(e, onChange);
                }
              }
            }}
            value={value}
          >
            {options?.map((option: FormSelectOption) => (
              <MenuItem
                key={option.value}
                value={option.value}
                sx={{
                  padding: '0.75rem',
                  '&.Mui-selected': {
                    backgroundColor: '#FFF',
                    '&.Mui-focusVisible': { backgroundColor: '#F9F9FA' }
                  },
                  '&.Mui-focusVisible': { backgroundColor: '#F9F9FA' }
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'start'
                  }}
                >
                  <Typography variant="body1" color="#344054">
                    {option.title}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </TextField>
        )}
      />
    </FormControl>
  );
}
