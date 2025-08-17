import React from 'react';

const RootLayout: React.FC = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Enterprise CRM</title>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
};

export default RootLayout;