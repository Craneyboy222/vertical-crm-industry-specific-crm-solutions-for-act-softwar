import nock from 'nock';

// test external API calls
nock('https://api.example.com')
  .get('/contacts')
  .reply(200, { contacts: [{ id: 1, name: 'Contact 1' }] });

nock('https://api.example.com')
  .post('/login')
  .reply(200, { token: 'fake-jwt-token' });