# Rently

## Project Overview

Rently is a full-stack web application designed to streamline property discovery, booking, and payment processes for both tenants and landlords. It integrates:

- Internal landlord-managed listings
- External property data from the Fáilte Ireland Open Data API
- Secure booking workflows
- Stripe-powered payment processing

Unlike traditional listing platforms, Rently provides a complete end-to-end rental experience within a single system.

![Rently App](screenshots/rently.png)

## Live Application

- Frontend: https://rently-eibq.onrender.com

- Backend API: https://rently-backend-okgq.onrender.com

## System Architecture


### Frontend

- Built with React and TypeScript

- Redux Toolkit + RTK Query

- Material UI

- React Router for navigation

- React Hook Form and Yup for form handling

### Backend

- Built with Flask

- Flask-JWT-Extended

- Flask-Bcrypt

- Flask-CORS

- SQLAlchemy ORM

### Data Storage

- SQLite

### External Services

- Stripe API

- Fáilte Ireland API

## How to Run the Project

1. Clone the repository

```
    git clone https://github.com/Sucodes/rently.git

    cd rently
```

2. Instructions on how you can setup the Flask backend can be found [here](backend/README.md)


3. Instructions on how you can setup the React frontend can be found [here](frontend/README.md)


4. You can interact with the API through the frontend application via the browser [here](https://rently-eibq.onrender.com)
