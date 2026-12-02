# CURA Login Test Plan

## Application Overview

Positive and negative login scenarios for the CURA Healthcare demo application. The plan assumes a fresh browser session and starts from the login form reached by selecting Make Appointment.

## Test Scenarios

### 1. CURA Login Functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid demo credentials log the user in

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from the CURA Healthcare home page and click Make Appointment.
    - expect: The login page is visible.
    - expect: The text “Please login to make appointment.” is displayed.
    - expect: The Username and Password fields and Login button are available.
  2. Enter username “John Doe” and password “ThisIsNotAPassword”.
    - expect: The fields contain the entered demo credentials.
    - expect: No validation or error message is shown before submission.
  3. Click Login.
    - expect: The login form closes and the Make Appointment booking form is displayed.
    - expect: The page heading contains “Make Appointment”.
    - expect: The user is not returned to the login form.

#### 1.2. Invalid username is rejected

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from a fresh login form reached through Make Appointment.
    - expect: The Username and Password fields are empty.
  2. Enter an unrecognized username and the valid demo password, then click Login.
    - expect: Login fails.
    - expect: The message “Login failed! Please ensure the username and password are valid.” is visible.
    - expect: The Make Appointment booking form is not displayed.
    - expect: Both the login form and error remain visible.

#### 1.3. Invalid password is rejected

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from a fresh login form.
    - expect: The login form is ready for input.
  2. Enter the valid demo username and an incorrect password, then click Login.
    - expect: Login fails.
    - expect: The message “Login failed! Please ensure the username and password are valid.” is visible.
    - expect: The appointment booking form is not displayed.

#### 1.4. Both credentials must not be empty

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from a fresh login form with both fields empty.
    - expect: The Username and Password fields are empty.
  2. Click Login without entering credentials.
    - expect: Login fails.
    - expect: The application displays the login failure message.
    - expect: The user remains on the login form.
    - expect: No booking page or session is created.

#### 1.5. Username cannot be submitted alone

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from a fresh login form.
    - expect: The login form is visible.
  2. Enter “John Doe” in Username, leave Password empty, and click Login.
    - expect: Login fails.
    - expect: The login failure message is visible.
    - expect: The user remains on the login form.
    - expect: The Password field is still empty.

#### 1.6. Password cannot be submitted alone

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from a fresh login form.
    - expect: The login form is visible.
  2. Leave Username empty, enter “ThisIsNotAPassword” in Password, and click Login.
    - expect: Login fails.
    - expect: The login failure message is visible.
    - expect: The user remains on the login form.
    - expect: The Username field is still empty.

#### 1.7. Whitespace credentials are rejected

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from a fresh login form.
    - expect: The login form is ready for input.
  2. Enter spaces only in Username and Password, or surrounding whitespace around otherwise valid credentials, then click Login.
    - expect: Whitespace-only input is not accepted.
    - expect: The login failure message is visible.
    - expect: No successful appointment session is established.

#### 1.8. Case sensitivity is enforced

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from a fresh login form.
    - expect: The login form is ready for input.
  2. Enter a credential with incorrect letter casing, such as “john doe” with the valid password or “John Doe” with a password whose casing differs.
    - expect: The mismatched credential fails.
    - expect: The login failure message is visible.
    - expect: The user remains on the login form.

#### 1.9. Failed login followed by valid login succeeds

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from a fresh login form.
    - expect: No prior login session or error is present.
  2. Submit invalid credentials and verify the login failure message.
    - expect: The login form remains visible with the failure message.
  3. Replace both fields with the valid demo username and password and click Login.
    - expect: The error is cleared.
    - expect: The Make Appointment booking form is displayed.
    - expect: The session proceeds normally with no stale error state.

#### 1.10. Login button does not create a session for invalid input

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Start from a fresh login form.
    - expect: The browser is not authenticated and the appointment form is absent.
  2. Submit invalid credentials multiple times using the Login button.
    - expect: Each attempt remains on the login form and shows the login failure message.
    - expect: No appointment form or authenticated state is created.
    - expect: The application remains usable for a subsequent valid login attempt.
