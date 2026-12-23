# StudentHub — Student Registration & Management System

StudentHub is a modern, SaaS-style Student Registration and Management application built with React, Vite, React Router, Recharts, Tailwind CSS, and browser LocalStorage persistence. It requires no backend server, database setup, or API keys to run locally.

## Project Overview

StudentHub helps an administrator register, inspect, search, filter, sort, update, and remove student records while automatically keeping dashboard statistics, recent activity logs, and enrollment analytics synchronized in real time.

## Features

- **Dashboard (`/`)**: Four live KPI stat cards with mini trend sparklines (Total Students, Active Students, Graduated Students, Total Courses), cumulative monthly enrollment chart (6 months / 12 months / all time), recently registered feed, and a quick-management preview table.
- **Student Management (`/students`)**: Instant search by name, student ID, email, phone, or course; course, status, and enrollment month filters; sortable columns; configurable pagination; bulk selection and deletion with confirmation; and switchable table and card-grid views.
- **Student Registration (`/register`)**: Two-column registration workflow with inline validation for required fields, minimum name length, email format and case-insensitive uniqueness, phone number format, and non-future date of birth. Automatically generates sequential unique IDs (`STU001`, `STU002`, ...) and persists to LocalStorage.
- **Student Profile (`/students/:id`)**: Detailed profile card with optional local photo upload (image type and 1.5 MB size validation), structured personal/contact/academic sections, chronological activity log, and Edit/Delete actions.
- **Edit Student (`/students/:id/edit`)**: Reuses the validated student form, prepopulates existing fields, prevents email conflicts with other records while permitting the student's own email, preserves the original student ID, and appends an update entry to the activity log.
- **Analytics (`/analytics`)**: Interactive Recharts visualizations for cumulative monthly enrollment trends, student status distribution donut chart, course distribution bar chart, and active vs. graduated cohort breakdown by course.
- **Settings (`/settings`)**: Editable administrator profile (reflected immediately in the sidebar and dashboard greeting) with email format validation, table page size selector, persistent light/dark mode toggle, CSV/JSON data export, clear all records, and one-click reset to the 12 sample records.

## Technology Stack

- **UI & Routing**: React 19, React Router DOM v7
- **Build Tool**: Vite 8, TypeScript
- **Styling**: Tailwind CSS v4 (custom light/dark theme tokens)
- **Charts**: Recharts v3
- **Icons**: Lucide React
- **Persistence**: Browser `localStorage` (with safe fallback for missing, corrupted, or partial data)
- **Testing**: Node.js built-in test runner (`node:test`) via `tsx`

## Installation Instructions

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/studenthub-management-system.git
cd studenthub-management-system
```

2. Install dependencies:

```bash
npm install
```

## How to Run Locally

Start the development server (runs at `http://localhost:3000`):

```bash
npm run dev
```

Build the production bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Type-check the codebase:

```bash
npm run lint
```

## Project Structure

```text
StudentHub/
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── README.md
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── components/
    │   ├── common/
    │   │   ├── Avatar.tsx
    │   │   ├── Button.tsx
    │   │   ├── ConfirmDialog.tsx
    │   │   ├── EducationIllustration.tsx
    │   │   ├── EmptyState.tsx
    │   │   ├── Input.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Select.tsx
    │   │   └── Toast.tsx
    │   ├── dashboard/
    │   │   ├── EnrollmentChart.tsx
    │   │   ├── RecentStudents.tsx
    │   │   └── StatCard.tsx
    │   ├── layout/
    │   │   ├── Header.tsx
    │   │   ├── Layout.tsx
    │   │   └── Sidebar.tsx
    │   └── students/
    │       ├── StudentCard.tsx
    │       ├── StudentFilters.tsx
    │       ├── StudentForm.tsx
    │       ├── StudentProfileCard.tsx
    │       └── StudentTable.tsx
    ├── context/
    │   └── StudentContext.tsx
    ├── data/
    │   └── initialStudents.ts
    ├── pages/
    │   ├── Analytics.tsx
    │   ├── Dashboard.tsx
    │   ├── EditStudent.tsx
    │   ├── RegisterStudent.tsx
    │   ├── Settings.tsx
    │   ├── StudentDetails.tsx
    │   └── Students.tsx
    ├── types/
    │   └── student.ts
    └── utils/
        ├── storage.ts
        ├── studentHelpers.test.ts
        ├── studentHelpers.ts
        └── validation.ts
```

## Screenshots

Capture and add your own application screenshots under a `docs/` folder if you wish to embed them here. The application includes the following primary screens:

- **Dashboard**: Deep navy sidebar, four KPI sparkline cards, 12-month enrollment area chart, recently registered list, and management preview table (light and dark modes).
- **Students Directory**: Searchable, filterable, sortable, paginated table and card-grid views with bulk actions.
- **Student Registration**: Two-column validated form paired with a custom graduation illustration panel.
- **Student Details**: Curved lavender profile header, optional avatar uploader, structured info panels, and activity timeline.
- **Analytics**: Interactive enrollment trends, status donut chart, course distribution, and cohort breakdown charts.

## Testing Information

Run the automated unit test suite:

```bash
npm test
```

The test suite (`src/utils/studentHelpers.test.ts`) covers:

- Sequential unique student ID generation (`generateNextStudentId`)
- Required field validation on empty form submissions
- Invalid email format, case-insensitive duplicate email detection, and future date-of-birth rejection
- Allowing a student to keep their own email address while editing
- Dashboard statistic calculations (`total`, `active`, `graduated`, `on leave`, `totalCourses`)
- Search, multi-filter, and sorting logic
- Analytics trend, course/status distribution, and CSV export generation

### Latest Verified Results

- Unit tests: **7 / 7 passed** (`npm test`)
- TypeScript check: **Passed** (`npm run lint`)
- Production build: **Succeeded** (`npm run build`)
- Responsive browser QA: **28 / 28 checks passed** across `1440px`, `1024px`, `768px`, and `390px` with zero horizontal page overflow and zero console errors.

## Note on Data Storage

All student records, administrator preferences, and notifications are stored locally in browser `localStorage` for demonstration and educational use. LocalStorage is not intended for storing sensitive real-world personal data in production.
