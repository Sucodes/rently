import type { SxProps, Theme } from '@mui/material';
import type { ReactNode } from 'react';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';

export interface FormControlProps<FormValueT extends FieldValues> {
  control: Control<FormValueT>;
  label: ReactNode;
  name: FieldPath<FormValueT>;
  type?: 'submit' | 'number' | 'text';
  helperText?: string;
  maxLength?: number;
  size?: 'small' | 'medium';
  placeholder?: string;
  value?: string | number | readonly string[];
  disabled?: boolean;
  readonly?: boolean;
}

export interface FormInputProps<
  FormValueT extends FieldValues
> extends FormControlProps<FormValueT> {
  number?: boolean;
  currency?: boolean;
}

export interface FormPasswordProps<
  FormValueT extends FieldValues
> extends FormControlProps<FormValueT> {
  checkPassword?: boolean;
}

export interface FormFileInputProps<
  FormValueT extends FieldValues
> extends FormControlProps<FormValueT> {
  supportedFiles: string;
  startIcon?: ReactNode;
  fileInputButtonStyle: SxProps<Theme>;
  setFile: (file: File | null) => void;
  setPreview?: (file: string | ArrayBuffer | null) => void;
}

export interface RadioData {
  value: string;
  heading: string;
}
export interface FormRadioProps<
  FormValueT extends FieldValues
> extends FormControlProps<FormValueT> {
  radioData: RadioData[];
}
