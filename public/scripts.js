/* JavaScript */
window.addEventListener('DOMContentLoaded', function () {
  console.log('Application Loaded');
  // Example of error handling
  try {
    initializeApp();
  } catch (error) {
    console.error('Error initializing app:', error);
  }

  function initializeApp() {
    // Initialize components
    console.log('Initializing components');
    // Fetch initial data
    fetchData('/api/contacts')
      .then(data => {
        console.log('Contacts loaded:', data);
      })
      .catch(error => {
        console.error('Error fetching contacts:', error);
      });
  }

  async function fetchData(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network response was not ok ' + response.statusText);
    }
    return response.json();
  }
});