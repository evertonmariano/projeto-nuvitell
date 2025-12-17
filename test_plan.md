# QA Test Plan: Nuvitell Login & i18n
**Version:** 1.0
**Date:** 2025-12-16

## 1. Introduction
This document outlines the test strategy and test cases for verifying the Login functionality and Internationalization (i18n) support in the Nuvitell application.

## 2. Scope
- **Login Screen**:
    - Email/Password authentication (Mock).
    - Google Social Login (Mock).
    - Outlook Social Login (Mock).
    - Registration form (Mock).
    - Super Admin access.
- **Route Protection**:
    - Redirect unauthenticated users to `/login`.
    - Allow authenticated users to access protected routes.
- **Internationalization**:
    - Language switching (pt-BR <-> en-US).
    - Default language verification.

## 3. Test Environment
- **OS**: Windows (User Environment)
- **Browser**: Chrome/Edge (Simulated/Dev Server)
- **URL**: Localhost (Vite Dev Server)

## 4. Test Cases

| ID | Feature | Description | Pre-conditions | Steps | Expected Result | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC01** | Route Protection | Verify redirection for unauthenticated users | User is logged out | 1. Navigate to `/` <br> 2. Observe URL | User is redirected to `/login` | Critical |
| **TC02** | Login | Verify successful login with Email/Password | User is on `/login` | 1. Enter valid email (e.g., `user@example.com`) <br> 2. Enter valid password <br> 3. Click "Sign In" | User is redirected to `/` | Critical |
| **TC03** | Login | Verify Super Admin login | User is on `/login` | 1. Enter `admin@nuvitell.com` <br> 2. Enter password `admin` <br> 3. Click "Sign In" | User is logged in as "Super Admin" | High |
| **TC04** | Social Login | Verify Google Login | User is on `/login` | 1. Click "Entrar com Google" | Toast "Logged in with google" appears. User redirected. | Medium |
| **TC05** | Social Login | Verify Outlook Login | User is on `/login` | 1. Click "Outlook" button | Toast "Logged in with outlook" appears. User redirected. | Medium |
| **TC06** | Registration | Verify New Account creation | User is on `/login` | 1. Click "Register" tab <br> 2. Fill details <br> 3. Click "Create Account" | Toast "Login successful" (mock). User redirected. | Medium |
| **TC07** | i18n | Verify Default Language | App Cache cleared | 1. Open App | Language is pt-BR | Low |
| **TC08** | i18n | Verify Language Switch | User is on Dashboard | 1. Click Globe Icon <br> 2. Select English | text changes to English | Low |
| **TC09** | Logout | Verify Logout functionality | User is logged in | 1. Click "Log Out" (or "Sair") in Footer | User redirected to `/login`. Session cleared. | High |

## 5. Exit Criteria
- All Critical and High priority tests must pass.
- No blocking bugs.
- QA Report generated.
