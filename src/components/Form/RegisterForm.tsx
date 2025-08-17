import React from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button } from '@mui/material';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

interface RegisterFormInputs {
  name: string;
  email: string;
  password: string;
}

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required')
});

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormInputs>({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      // Simulate register API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('User registered:', data);
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-4">
      <TextField
        label="Name"
        variant="outlined"
        {...register('name')}
        error={!!errors.name}
        helperText={errors.name?.message}
        fullWidth
        aria-label="Name"
      />
      <TextField
        label="Email"
        variant="outlined"
        {...register('email')}
        error={!!errors.email}
        helperText={errors.email?.message}
        fullWidth
        aria-label="Email"
      />
      <TextField
        label="Password"
        variant="outlined"
        type="password"
        {...register('password')}
        error={!!errors.password}
        helperText={errors.password?.message}
        fullWidth
        aria-label="Password"
      />
      <Button type="submit" variant="contained" color="primary" disabled={isSubmitting} fullWidth>
        {isSubmitting ? 'Registering...' : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;
