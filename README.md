# PackRight

**Smart Travel Packing Checklist Application**

## Overview

PackRight is a web-based application designed to help individuals organize their travel preparations and manage packing requirements efficiently.

It allows users to create trips by selecting a travel category, entering their destination and travel dates, and receiving a predefined packing checklist based on their travel purpose.

Users can customize their checklists, mark items as packed, track their packing progress, and receive in-app reminders when their travel dates approach.

## Problem Statement

Preparing for a trip involves remembering and organizing numerous essential items. Travelers often forget important belongings, struggle to manage packing requirements, or rely on manually created checklists.

PackRight aims to simplify travel preparation by providing category-based packing checklists, customizable packing lists, and progress tracking in a centralized platform.

## Planned Features

- User registration and authentication.
- Secure password storage using password hashing.
- Selection of predefined travel categories.
- Create and manage multiple trips.
- Enter destination and travel dates.
- Automatically generate packing checklists based on travel categories.
- Add new packing items.
- Edit and delete existing packing items.
- Mark items as packed or unpacked.
- Track total, packed, and remaining items.
- Display packing completion percentage.
- Receive in-app reminders for upcoming trips.
- Identify incomplete packing before travel dates.
- View previous trips and their associated checklists.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Database | SQLite |
| Database Operations | Python sqlite3 module |
| Version Control | Git and GitHub |

## Project Structure

The project follows a separated frontend-backend architecture.

- `frontend/` – Contains the user interface, styling, JavaScript functionality, and image assets.
- `frontend/pages/` – Contains the HTML pages for login, signup, and the home page.
- `frontend/css/` – Contains the application's stylesheets.
- `frontend/js/` – Contains client-side JavaScript functionality.
- `backend/` – Contains the server-side application and backend logic.
- `backend/app/api/` – Handles API endpoints and HTTP requests.
- `backend/app/schemas/` – Defines request and response validation structures.
- `backend/app/models/` – Contains database-related models and operations.
- `backend/app/services/` – Handles application logic, including default checklist generation.
- `backend/app/core/` – Contains core application configuration and supporting functionality.
- `tests/` – Contains test cases for application functionality.
- `docs/` – Contains project architecture and technical documentation.

## User Workflow

PackRight provides a straightforward workflow to organize travel preparations.

### 1. User Registration and Login
- New users create an account using their name, email, and password.
- Existing users can log in using their registered credentials.
- Passwords are stored securely as hashes.
- Users can access only their own trips and packing information.

### 2. Trip Creation
- Users select one of the predefined travel categories.
- Enter their travel destination.
- Provide their travel start and end dates.
- Create a trip to automatically generate its default packing checklist.

### 3. Packing Checklist Management
- Users receive a checklist based on their selected travel category.
- Add additional packing items when necessary.
- Edit or delete existing items.
- Mark items as packed or unmark them when required.

### 4. Packing Progress Tracking
- View the total number of packing items.
- Track the number of packed and remaining items.
- Monitor the packing completion percentage.
- Keep track of packing progress for each trip independently.

### 5. Reminders and Previous Trips
- Receive in-app reminders when travel dates approach.
- Identify upcoming trips with incomplete packing.
- View previously created trips and access their checklists.

## Travel Categories

PackRight provides six predefined travel categories, each with its own default packing checklist.

1. Business Trip
2. Spiritual Trip
3. Friends' Trip
4. Family Vacation
5. Adventure Trip
6. Solo Trip

## Project Scope

- The application supports six predefined travel categories.
- Packing checklists are generated using predefined backend logic.
- Users can customize their packing lists independently for each trip.
- Packing progress is calculated dynamically based on item status.
- Reminders are provided within the application.
- Users can create and manage multiple trips.
- Each user's trips and checklist information remain accessible only to that user.
- External travel APIs, weather integrations, and third-party notification services are outside the scope of the first version.

## Project Status

**Status:** Initial setup and development.

PackRight is currently under development. The application will be implemented progressively, with a focus on understanding Python backend development, API integration, database management, and frontend functionality.