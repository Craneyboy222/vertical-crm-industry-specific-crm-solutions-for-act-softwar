import React from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button } from '@mui/material';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

interface ProfileFormInputs {
  name: string;
  email: string;
}

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required')
});

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormInputs>({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: ProfileFormInputs) => {
    try {
      // Simulate profile update API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Profile updated:', data);
    } catch (error) {
      console.error('Profile update failed', error);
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
      <Button type="submit" variant="contained" color="primary" disabled={isSubmitting} fullWidth>
        {isSubmitting ? 'Updating...' : 'Update Profile'}
      </Button>
    </form>
  );
};

export default ProfileForm;
