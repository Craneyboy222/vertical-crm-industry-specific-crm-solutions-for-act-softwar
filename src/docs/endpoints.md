# API Endpoints

## Authentication
- **POST** `/api/login`: User login. Requires `email` and `password`.
- **POST** `/api/register`: Register a new user. Requires `name`, `email`, and `password`.

## Contacts
- **GET** `/api/contacts`: Retrieve a list of contacts.
- **POST** `/api/contacts`: Create a new contact. Requires contact details.
- **PUT** `/api/contacts/{id}`: Update a contact by ID.
- **DELETE** `/api/contacts/{id}`: Delete a contact by ID.

## Leads
- **GET** `/api/leads`: Retrieve a list of leads.
- **POST** `/api/leads`: Create a new lead.
- **PUT** `/api/leads/{id}`: Update a lead by ID.
- **DELETE** `/api/leads/{id}`: Delete a lead by ID.

## Deals
- **GET** `/api/deals`: Retrieve a list of deals.
- **POST** `/api/deals`: Create a new deal.
- **PUT** `/api/deals/{id}`: Update a deal by ID.
- **DELETE** `/api/deals/{id}`: Delete a deal by ID.

## Tasks
- **GET** `/api/tasks`: Retrieve a list of tasks.
- **POST** `/api/tasks`: Create a new task.
- **PUT** `/api/tasks/{id}`: Update a task by ID.
- **DELETE** `/api/tasks/{id}`: Delete a task by ID.

## Documents
- **GET** `/api/documents`: Retrieve a list of documents.
- **POST** `/api/documents`: Upload a new document.
- **DELETE** `/api/documents/{id}`: Delete a document by ID.

## Reports
- **GET** `/api/reports`: Retrieve a list of reports.
- **POST** `/api/reports`: Generate a new report.

## Notifications
- **GET** `/api/notifications`: Retrieve a list of notifications.

## Settings
- **GET** `/api/settings`: Retrieve user settings.
- **PUT** `/api/settings/{id}`: Update settings by ID.
