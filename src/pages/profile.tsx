import React, { useState } from 'react';
import Head from 'next/head';
import { TextField, Button } from '@material-ui/core';

const ProfilePage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSave = () => {
    // Handle profile save logic here
    console.log('Profile saved');
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <Head>
        <title>Profile - Enterprise CRM</title>
      </Head>
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      <form className="max-w-lg">
        <TextField
          label="Name"
          type="text"
          fullWidth
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-4"
        />
        <TextField
          label="Email"
          type="email"
          fullWidth
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4"
        />
        <Button variant="contained" color="primary" onClick={handleSave}>
          Save
        </Button>
      </form>
    </div>
  );
};

export default ProfilePage;