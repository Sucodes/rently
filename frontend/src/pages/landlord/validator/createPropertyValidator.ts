import * as Yup from 'yup';

export const createPropertyValidator = Yup.object({
  title: Yup.string()
    .required('Title is a required field')
    .min(10, 'Title must be at least 10 characters'),
  description: Yup.string()
    .required('Description is a required field')
    .min(20, 'Description must be at least 20 characters'),
  location: Yup.string()
    .required('Location is a required field'),
  county: Yup.string()
    .required('County is a required field'),
  address: Yup.string()
    .required('Address is a required field'),
  postcode: Yup.string()
    .required('Postcode is a required field')
    .max(10, 'Postcode must be at most 10 characters'),
  price: Yup.number()
    .required('Price is a required field')
    .positive('Price must be a positive number'),
  property_type: Yup.string()
    .required('Property type is a required field'),
  image: Yup.string()
    .url('Image must be a valid URL')
});
