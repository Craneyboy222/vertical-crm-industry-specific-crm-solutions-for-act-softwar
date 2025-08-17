CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Contacts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id),
    name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    company TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Leads (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id),
    contact_id INTEGER REFERENCES Contacts(id),
    status TEXT NOT NULL,
    value DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Deals (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id),
    lead_id INTEGER REFERENCES Leads(id),
    stage TEXT NOT NULL,
    value DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Tasks (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id),
    title TEXT NOT NULL,
    description TEXT,
    due_date DATE,
    status TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Documents (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id),
    deal_id INTEGER REFERENCES Deals(id),
    file_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Reports (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id),
    report_type TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id),
    message TEXT NOT NULL,
    type TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Settings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id),
    setting_key TEXT NOT NULL,
    setting_value TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);