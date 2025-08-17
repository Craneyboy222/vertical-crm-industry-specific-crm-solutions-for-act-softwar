# API Reference

## Authentication
### POST /api/login
- **Description**: Log in to the application.
- **Request Body**:
  - `email` (string): User's email address.
  - `password` (string): User's password.
- **Responses**:
  - `200`: Successful login, returns a JWT token.
  - `401`: Unauthorized, invalid credentials.

### POST /api/register
- **Description**: Register a new user.
- **Request Body**:
  - `name` (string): User's full name.
  - `email` (string): User's email address.
  - `password` (string): User's password.
- **Responses**:
  - `201`: User successfully registered.
  - `400`: Bad request, invalid input.

## Contacts
### GET /api/contacts
- **Description**: Retrieve a list of contacts.
- **Responses**:
  - `200`: Successful retrieval of contacts.

### POST /api/contacts
- **Description**: Create a new contact.
- **Request Body**:
  - `name` (string): Contact's name.
  - `phone` (string): Contact's phone number.
  - `email` (string): Contact's email address.
  - `company` (string): Contact's company.
- **Responses**:
  - `201`: Contact successfully created.
  - `400`: Bad request, invalid input.

### PUT /api/contacts/{id}
- **Description**: Update a contact.
- **Parameters**:
  - `id` (string): Contact ID.
- **Request Body**:
  - `name` (string): Contact's name.
  - `phone` (string): Contact's phone number.
  - `email` (string): Contact's email address.
  - `company` (string): Contact's company.
- **Responses**:
  - `200`: Contact successfully updated.
  - `404`: Contact not found.

### DELETE /api/contacts/{id}
- **Description**: Delete a contact.
- **Parameters**:
  - `id` (string): Contact ID.
- **Responses**:
  - `204`: Contact successfully deleted.
  - `404`: Contact not found.

## Leads
### GET /api/leads
- **Description**: Retrieve a list of leads.
- **Responses**:
  - `200`: Successful retrieval of leads.

### POST /api/leads
- **Description**: Create a new lead.
- **Request Body**:
  - `contact_id` (string): Associated contact ID.
  - `status` (string): Lead status.
  - `value` (number): Lead value.
- **Responses**:
  - `201`: Lead successfully created.
  - `400`: Bad request, invalid input.

### PUT /api/leads/{id}
- **Description**: Update a lead.
- **Parameters**:
  - `id` (string): Lead ID.
- **Request Body**:
  - `status` (string): Lead status.
  - `value` (number): Lead value.
- **Responses**:
  - `200`: Lead successfully updated.
  - `404`: Lead not found.

### DELETE /api/leads/{id}
- **Description**: Delete a lead.
- **Parameters**:
  - `id` (string): Lead ID.
- **Responses**:
  - `204`: Lead successfully deleted.
  - `404`: Lead not found.

## Error Handling
All endpoints return structured error messages with error codes and descriptive messages to facilitate debugging and error resolution.

## Logging
The application implements logging using the ELK Stack to provide detailed insights into API usage and errors, aiding in monitoring and troubleshooting.

## Security
All endpoints require authentication via JWT tokens, ensuring secure access to resources. Role-based access control is enforced to restrict actions based on user roles. Data is transmitted over HTTPS to ensure confidentiality and integrity.
