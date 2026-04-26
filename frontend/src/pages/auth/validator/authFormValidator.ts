import * as Yup from 'yup';

export const loginAuthValidator = Yup.object({
  email: Yup.string()
    .email('Email must be a valid email')
    .required('This field is required '),
  password: Yup.string()
    .required('Password is a required field')
    .min(10, 'Password must be at least 10 characters')
    .test(
      'isValidPass',
      'Password should contain at least: 1 uppercase, 1 lowercase, 1 number and 1 special character',
      (value: string) => {
        const isValid =
          /[A-Z]/.test(value) === true &&
          /[a-z]/.test(value) === true &&
          /[0-9]/.test(value) === true &&
          /[!@?&#$%^]/.test(value) === true &&
          /[0-9]/.test(value) === true;
        return isValid;
      }
    )
});

export const registerAuthValidator = Yup.object({
  name: Yup.string()
    .required('Name is a required field')
    .test(
      'isValidPass',
      'Name should not contain any number',
      (value: string) => /[0-9]/.test(value) === false
    ),
  email: Yup.string()
    .required('Email is a required field')
    .email('Email must be a valid email'),
  password: Yup.string()
    .required('Password is a required field')
    .min(10, 'Password must be at least 10 characters')
    .test(
      'isValidPass',
      'Password should contain at least: 1 uppercase, 1 lowercase, 1 number and 1 special character',
      (value: string) => {
        const isValid =
          /[A-Z]/.test(value) === true &&
          /[a-z]/.test(value) === true &&
          /[0-9]/.test(value) === true &&
          /[!@?&#$%^]/.test(value) === true &&
          /[0-9]/.test(value) === true;
        return isValid;
      }
    )
});
