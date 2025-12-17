# Projeto Nuvitell

A modern VoIP management dashboard built with React, Vite, and Tailwind CSS. This application provides a comprehensive interface for managing users, extensions, and system settings with a focus on usability and strict Role-Based Access Control (RBAC).

## Key Features

### 1. User Management
- **Role-Based Access Control (RBAC)**:
    - **Super Admin**: Full access to all system features, including management of other Admins.
    - **Admin**: Ability to manage common users but restricted from modifying Super Admin profiles.
    - **User**: Limited access to personal settings and dashboard view.
- **CRUD Operations**: Complete Create, Read, Update, and Delete functionality for user profiles.
- **Permissions**: Granular permission settings (e.g., `view_users`, `edit_users`, `manage_billing`).

### 2. Authentication & Security
- **Secure Login Flow**: 
    - Dedicated login screen with support for social login (simulated).
    - **Forgot Password**: Password recovery simulation flow.
    - **Language Support**: Instant language switching (PT-BR / EN-US) on the login screen.
- **Session Management**: Persistent authentication state using highly reactive context.

### 3. Notifications System
- **Interactive UI**: Real-time notification badge and dropdown menu.
- **Actions**: Mark individual notifications as read, mark all as read, or dismiss notifications.
- **Context-Aware**: Notifications persist across navigation within the session.

### 4. UI/UX & Branding
- **Custom Branding**: Tailored "Nuvitell" styling using a specific color palette (Navy Blue Primary).
- **Responsive Design**: Mobile-friendly sidebar and layouts.
- **Modern Components**: Built on top of `shadcn/ui` for accessible and consistent design patterns.

## Technologies Used

- **Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Shadcn UI
- **Routing**: React Router DOM v6
- **State Management**: React Context API
- **Internationalization**: i18next
- **Icons**: Lucide React
- **Utilities**: date-fns, sonner (toast)

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation

1. Clone the repository:
   ```sh
   git clone <repository-url>
   ```
2. Install dependencies:
   ```sh
   npm install
   ```

### Running the Application

Start the development server:
```sh
npm run dev
```

## Test Credentials

To explore the different roles, use the following default credentials (any password will work):

| Role | Email | Access Level |
|------|-------|--------------|
| **Super Admin** | `superadmin@nuvitell.com` | Full System Access |
| **Admin** | `admin@nuvitell.com` | User Management (Restricted) |
| **User** | `user@nuvitell.com` | View Only |

## Project Structure

- `/src/components`: Reusable UI components (Sidebar, Header, NuvitellLogo, etc.)
- `/src/contexts`: Global state providers (AuthContext, NotificationContext)
- `/src/pages`: Main application views (Login, Users, Dashboard)
- `/src/lib`: Utility functions and shadcn configuration
- `/public`: Static assets (Logos, icons)

---
© 2024 Nuvitell VoIP Solutions
