import { createTheme, outlinedInputClasses, type Theme } from '@mui/material';

export const theme: Theme = createTheme({
  palette: {
    primary: {
      light: '#C1D3F7',
      main: '#3E7DF8',
      dark: '#3E7DF8'
    }
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          '& label.Mui-focused': {
            color: '#6F7E8C'
          },
          '& .css-24rejj-MuiInputBase-input-MuiOutlinedInput-input': {
            fontFamily: 'Inter',
            fontSize: '0.875rem'
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: {
          borderColor: '#EAECF0',
          border: '.094rem solid transparent',
          borderRadius: '.5rem'
        },
        root: {
          [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: '#EAECF0',
            border: '.094rem solid transparent',
            borderRadius: '.5rem'
          },
          [`&.Mui-focused .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: 'transparent',
            border: '.094rem solid'
          }
        }
      }
    },
    MuiButton: {
        styleOverrides: {
            root: {
                '&:focus': { outline: 'none' },
                '&:focus-visible': { outline: 'none', boxShadow: 'none' }
            }
        }
    }
  }
});