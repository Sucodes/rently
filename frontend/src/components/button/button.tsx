import {
  CircularProgress,
  Button as MUIButton,
  Typography
} from '@mui/material';
import React from 'react';
import type { ButtonProps as MUIButtonProps, SxProps } from '@mui/material';

export interface ButtonProps {
  onClick: MUIButtonProps['onClick'];
  disabled?: boolean;
  text: string;
  width?: string;
  styleOverrides?: SxProps;
  loadingIcon?: boolean;
  variant: 'contained' | 'outlined' | 'text';
}

const Button: React.FC<ButtonProps> = ({
  onClick,
  disabled,
  text,
  width,
  styleOverrides,
  loadingIcon,
  variant
}) => {
  const style = {
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: width,
    ...styleOverrides
  };

  return (
    <MUIButton
      disabled={disabled}
      disableRipple
      disableElevation
      sx={style}
      onClick={onClick}
      variant={variant}
    >
      {loadingIcon && (
        <CircularProgress
          size="1rem"
          sx={{
            color: 'inherit',
            mr: '.25rem'
          }}
        />
      )}
      {text && (
        <Typography component="div" color="inherit">
          {text}
        </Typography>
      )}
    </MUIButton>
  );
};

export default Button;
