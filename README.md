# Budget Prep Tool - Angular 20 Application

A modern, scalable Angular application for budget preparation and management.

## 🏗️ Architecture & Folder Structure

This application follows Angular best practices with a clean, scalable architecture:

```
src/app/
├── core/                    # Core functionality (singletons)
│   ├── guards/             # Route guards
│   │   ├── auth.guard.ts   # Authentication guard
│   │   └── index.ts
│   ├── services/           # Core services
│   │   ├── auth.service.ts # Authentication service
│   │   └── index.ts
│   └── index.ts
├── features/               # Feature modules
│   ├── auth/              # Authentication feature
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.css
│   └── home/              # Home/Dashboard feature
│       ├── home.component.ts
│       ├── home.component.html
│       └── home.component.css
├── shared/                # Shared resources
│   ├── interfaces/        # TypeScript interfaces
│   │   ├── auth.interface.ts
│   │   ├── home.interface.ts
│   │   └── index.ts
│   ├── utils/            # Utility functions
│   │   ├── common.utils.ts
│   │   └── index.ts
│   └── index.ts
├── app.config.ts         # Application configuration
├── app.routes.ts         # Route definitions
├── app.ts               # Root component
├── app.html             # Root template
└── app.css              # Root styles
```

## 🚀 Features

- **Modern Angular 20** with standalone components
- **Signal-based state management** for reactive UI
- **Lazy loading** for optimal performance
- **Type-safe** with TypeScript interfaces
- **Authentication system** with guards
- **Responsive design** using Tailwind CSS
- **Clean architecture** following Angular best practices

## 🛠️ Technology Stack

- **Angular 20** - Latest Angular framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library for Tailwind
- **Jest** - Testing framework
- **Bun** - Fast JavaScript runtime and package manager

## 📦 Installation

```bash
# Install dependencies
bun install

# Start development server
bun run start

# Run tests
bun run test

# Build for production
bun run build
```

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
