# Multi Factor Auth System

## About This Project

This project is a multi-factor authentication prototype with a Flask backend and an Expo React Native mobile client. It supports user registration and password login backed by MongoDB, then uses Duo Security to send and verify SMS passcodes before completing authentication.

This application was built as a course team project for CS504.

### My Contribution

- Setting up the Expo React Native client and styled login flow.
- Implementing user registration and MongoDB-backed user storage.
- Building the Duo Security integration for user provisioning, SMS delivery, and OTP verification.
- Connecting the authentication screens to the Flask backend and completing the registration, login, and MFA flow.

### Team

- Shila Jahanbin
- Sai Shruthi Sridhar
- Sumit K C

## Features

- User registration with username, password, and phone number.
- Password authentication using bcrypt-hashed passwords.
- MongoDB persistence for user records and login timestamps.
- Duo Security SMS passcode delivery and OTP verification.
- Expo/React Native screens for registration, login, OTP entry, and success states.

## Screenshots

| Sign in | Create account |
| --- | --- |
| ![SecureSign sign-in screen](docs/screenshots/01-login.png) | ![SecureSign registration screen](docs/screenshots/02-register.png) |

| Duo SMS verification | Verified |
| --- | --- |
| ![SecureSign SMS passcode screen](docs/screenshots/03-otp.png) | ![SecureSign verified screen](docs/screenshots/04-success.png) |


## Prerequisites

- Python 3.9 or newer
- Node.js and npm
- MongoDB running locally or an accessible MongoDB deployment
- A Duo Security account with Auth and Admin API credentials
- Expo CLI or the Expo tooling installed through the frontend project

## Configuration

Create `MFA-Project/Backend/.env` with the values for the MongoDB and Duo environments:

```env
MONGO_URI=mongodb://localhost:27017/
SECRET_KEY=replace-with-a-long-random-secret
DUO_IKEY=your-duo-auth-integration-key
DUO_SKEY=your-duo-auth-secret-key
DUO_HOST=your-duo-api-host
DUO_ADMIN_IKEY=your-duo-admin-integration-key
DUO_ADMIN_SKEY=your-duo-admin-secret-key
DUO_ADMIN_HOST=your-duo-admin-api-host
CORS_ORIGINS=http://localhost:8081
FLASK_HOST=0.0.0.0
FLASK_DEBUG=false
SESSION_COOKIE_SECURE=false
```

Do not commit real credentials. The frontend API address is currently defined in `MFA-Project/Frontend/mfa-ui/constants.js`; update `BASE_URL` to the machine running Flask. A physical device or emulator may need the host machine's LAN address instead of `localhost`.

## Running the Backend

From the backend directory, create and activate a virtual environment, install the required packages, and start Flask:

```bash
cd MFA-Project/Backend
python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The backend listens on `http://localhost:5000` by default. MongoDB must be available before registration or login can work.

## Running the Frontend

In a second terminal:

```bash
cd MFA-Project/Frontend/mfa-ui
npm install
npm start
```

Use the Expo development server to open the app on an emulator, simulator, physical device, or web browser. The normal flow is:

1. Register a user and associate a phone number with the Duo account.
2. Log in with the username and password.
3. Request the SMS passcode and enter it on the OTP screen.
4. Continue to the success screen after Duo approves the code.

## Project Structure

```text
MFA-Project/
├── Backend/                 # Flask routes, MongoDB models, and Duo integration
└── Frontend/mfa-ui/         # Expo React Native application
```

## Current Limitations

This is a course-project prototype and is not production-ready. Before deployment, add rate limiting and automated tests, use HTTPS with secure cookies, add a protected authenticated endpoint, and add cleanup or transactional handling when Duo provisioning fails after database registration.