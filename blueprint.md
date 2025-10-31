# Project Blueprint

## Overview

This document outlines the plan for adding Google authentication and migrating the data storage to Firebase.

## Current State

The application is a React single-page application with a Node.js/Express backend. Data is currently stored in a local `db.json` file.

## Plan

### 1. Firebase Integration

*   **Firebase Project:** Create a new Firebase project.
*   **Dependencies:** Add the Firebase SDK to the project.
*   **Configuration:** Create a `src/firebase.js` file to initialize Firebase with your project's configuration.

### 2. Authentication

*   **Sign-In Page:** Create a new `SignIn.jsx` component with a "Sign in with Google" button.
*   **Authentication Logic:** Implement the sign-in flow using Firebase Authentication.
*   **State Management:** Use Zustand to manage the user's authentication state globally in the application.
*   **Protected Routes:** Update the routing in `App.jsx` to restrict access to certain pages to authenticated users.

### 3. Data Storage Migration

*   **Firestore Database:** Set up a Firestore database in your Firebase project.
*   **Backend Update:** Modify the `server/server.js` file to use the Firebase Admin SDK to connect to Firestore.
*   **API Endpoints:** Update the existing API endpoints (`/api/challenges`) to perform CRUD (Create, Read, Update, Delete) operations on a `challenges` collection in Firestore instead of the `db.json` file.

### 4. Deployment (Future)

Once the application is working locally with the new features, we will address the deployment. This will likely involve deploying the backend to a service like Google Cloud Run and the frontend to Firebase Hosting.
