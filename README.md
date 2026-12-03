# Feedback-F | Academic Feedback Management System

A full-stack academic feedback platform designed to digitize student feedback collection, evaluate faculty performance, and generate actionable institutional insights through analytics and AI-powered summaries.

## 1. Product Identity

| Property         | Details                             |
| ---------------- | ----------------------------------- |
| Project          | Academic Feedback Management System |
| Repository       | Feedback-F                          |
| Application Type | Full-Stack Web Application          |
| Frontend         | React.js                            |
| Backend          | Node.js, Express.js                 |
| Database         | MongoDB                             |
| Status           | Deployed                            |

## 2. Product Overview

Traditional academic feedback collection often relies on disconnected forms and manual analysis, making it difficult for institutions to evaluate faculty performance and identify areas for improvement.

Feedback-F provides a centralized interface for collecting anonymous student feedback, managing academic evaluation workflows, and presenting structured performance analytics.

The platform provides dedicated dashboards for faculty members and administrators, along with AI-powered summaries that help administrators interpret feedback data and make informed academic decisions.

### Key Objectives

- Digitize academic feedback collection and management.
- Provide structured faculty performance evaluation.
- Enable faculty-wise and parameter-wise performance comparisons.
- Generate AI-powered summaries from academic analytics.
- Simplify institutional decision-making through centralized dashboards.

## 3. Live Demo

**Live Application:** https://feedback-f.onrender.com

**Source Code:**

- Frontend Repository: [Feedback-F](FRONTEND_REPOSITORY_URL)
- Backend Repository: [Feedback-B](BACKEND_REPOSITORY_URL)

## 4. Product Screenshots

The following screenshots showcase the application's major interfaces and workflows.

### Admin Dashboard

![Admin Dashboard](./screenshots/admin-dashboard.png)

### Faculty Dashboard

![Faculty Dashboard](./screenshots/faculty-dashboard.png)

### Feedback Form Dashboard

![Feedback Forms](./screenshots/feedback-dashboard.png)

### AI-Powered Feedback Summary

![AI Feedback Summary](./screenshots/ai-feedback-summary.png)

### Feedback Submission

![Feedback Form](./screenshots/feedback-form.png)

## 5. Core Features

### Role-Based Dashboards

- Dedicated dashboards for faculty members and administrators.
- Role-specific navigation and application workflows.
- Session-aware authentication and protected application routes.

### Academic Feedback Management

- Generate feedback links by selecting subjects and academic terms.
- Allow students to submit anonymous academic feedback.
- Structured feedback forms with multiple evaluation parameters.
- Prevent duplicate feedback submissions for the same faculty and subject.

### Faculty Performance Analytics

- Faculty-wise performance metrics.
- Parameter-wise evaluation scores.
- Overall academic performance insights.
- Compare performance across multiple faculty members.
- Present structured feedback analytics through dashboards.

### AI-Powered Feedback Analysis

- Display AI-generated summaries based on faculty performance analytics.
- Integrate OpenRouter with GPT-3.5 Turbo for AI-powered analysis.
- Help administrators identify faculty strengths and improvement areas.
- Present analytical summaries alongside performance metrics.

### Frontend Performance Optimization

- Implemented in-memory caching using JavaScript plain objects.
- Reuse previously fetched faculty analytics across function calls.
- Avoid unnecessary API requests when revisiting faculty performance data.
- Improve the experience when comparing analytics across multiple faculty members.

### Excel Report Generation

- Integrated ExcelJS to generate downloadable Excel reports containing academic feedback data.
- Enabled exporting feedback records into structured Excel spreadsheets for easier analysis and record keeping.
- Simplified offline review and sharing of collected academic feedback.

## 6. How It Works

The application follows a structured academic feedback workflow.

1. **Faculty Management:** Administrators manage faculty members and academic subjects.
2. **Subject Selection:** Faculty members select an available subject and academic term.
3. **Feedback Link Generation:** The system generates a dedicated feedback link.
4. **Feedback Collection:** Students access the link and submit anonymous feedback.
5. **Duplicate Prevention:** The backend validates submissions to prevent duplicate feedback.
6. **Analytics Processing:** Feedback data is processed to calculate faculty-wise, parameter-wise, and overall performance metrics.
7. **AI Summary Generation:** Analytical data is provided to the AI integration to generate meaningful summaries.
8. **Performance Evaluation:** Faculty members and administrators access relevant analytics through their dashboards.

## 7. System Architecture

The frontend follows a component-based React architecture, separating application pages, reusable UI components, navigation, chart visualizations, authentication state, and utility functions.

### Frontend Project Structure

```text
src/
├── App.css
├── App.jsx
├── index.css
├── main.jsx
│
├── charts/
│   ├── barGraph.jsx
│   └── HorizontallBars.jsx
│
├── components/
│   ├── AddSubject.jsx
│   ├── AISummaryBox.jsx
│   ├── CreateFrom.jsx
│   ├── Dashboard.jsx
│   ├── DonutChart.jsx
│   ├── FeedbackLinks.jsx
│   ├── ForgotPassword.jsx
│   ├── generateBtn.jsx
│   │
│   ├── Css/
│   │   ├── AISummaryBox.module.css
│   │   ├── Dashboard.css
│   │   └── Loader.module.css
│   │
│   ├── Navigation/
│   │   ├── AdminNav.jsx
│   │   ├── FacultyNav.jsx
│   │   └── SuperAdminNav.jsx
│   │
│   └── utilityComponents/
│       ├── Footer.jsx
│       ├── Header.jsx
│       ├── Loader.jsx
│       ├── Sidebar.jsx
│       ├── SkeletonCard.css
│       └── SkeletonCard.jsx
│
├── data/
│   └── questions.js
│
├── pages/
│   ├── DemoWorkspace.jsx
│   ├── FeedbackForm.jsx
│   ├── FeedBackSent.jsx
│   ├── homePage.css
│   ├── HomePage.jsx
│   ├── Institution_form.jsx
│   ├── login.jsx
│   ├── PasswordReset.jsx
│   │
│   ├── admin/
│   │   ├── AddFaculty.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── FacultyDashFromAdmin.jsx
│   │   └── Subjects.jsx
│   │
│   ├── faculty/
│   │   └── FacultyDashboard.jsx
│   │
│   └── sAdmin/
│       └── SAdminDash.jsx
│
├── store/
│   └── AuthProvider.jsx
│
└── utils/
    ├── fetchFn.js
    ├── getAiSummary.js
    └── withLoader.js
```

### Directory Responsibilities

| Directory                       | Responsibility                                                                 |
| ------------------------------- | ------------------------------------------------------------------------------ |
| `charts/`                       | Reusable bar chart and horizontal bar chart components                         |
| `components/`                   | Shared UI components, dashboards, feedback forms, and AI summary components    |
| `components/Navigation/`        | Role-specific navigation for administrators, faculty, and super administrators |
| `components/utilityComponents/` | Shared layout components, loaders, skeletons, headers, and footers             |
| `data/`                         | Feedback questions and static application data                                 |
| `pages/`                        | Main application pages and workflows                                           |
| `pages/admin/`                  | Administrator dashboards, faculty management, and subject management           |
| `pages/faculty/`                | Faculty-specific dashboard                                                     |
| `pages/sAdmin/`                 | Super administrator dashboard                                                  |
| `store/`                        | Authentication context and application-level authentication state              |
| `utils/`                        | API request handling, AI summary integration, and loading utilities            |

### Important Frontend Components

- **AuthProvider.jsx:** Provides shared authentication state across the application.
- **fetchFn.js:** Centralizes frontend API request handling.
- **getAiSummary.js:** Handles AI summary-related frontend functionality.
- **AISummaryBox.jsx:** Displays AI-generated academic feedback insights.
- **FacultyDashFromAdmin.jsx:** Allows administrators to access faculty performance dashboards.
- **FeedbackForm.jsx:** Provides the student feedback submission interface.
- **barGraph.jsx / HorizontallBars.jsx:** Visualizes academic performance metrics.
- **DonutChart.jsx:** Displays data through donut chart visualizations.
- **withLoader.js:** Provides loading-related utility functionality.

### Directory Responsibilities

| Directory  | Responsibility                      |
| ---------- | ----------------------------------- |
| components | Reusable UI components              |
| pages      | Application pages and dashboards    |
| data       | Static data and configurations      |
| store      | Application state management        |
| utils      | Shared utility functions            |
| services   | API communication and service logic |

### Application Architecture Flow

```text
        React Application
                |
        Role-Based Routing
                |
       -------------------
       |                 |
   Admin Panel      Faculty Panel
       |                 |
       -------------------
                |
        Service Layer
                |
         REST API Calls
                |
        Express Backend
                |
       -------------------
       |                 |
    MongoDB          AI Service
                         |
                  OpenRouter API
```

## 8. Technology Stack

### Frontend

| Technology   | Purpose                        |
| ------------ | ------------------------------ |
| React.js     | Component-based UI development |
| JavaScript   | Application logic              |
| Material UI  | Reusable UI components         |
| Tailwind CSS | Utility-first styling          |

### Backend Integration

| Technology    | Purpose                       |
| ------------- | ----------------------------- |
| Node.js       | Backend runtime               |
| Express.js    | REST API framework            |
| MongoDB       | Database                      |
| Passport.js   | Authentication                |
| OpenRouter    | AI integration                |
| GPT-3.5 Turbo | AI-powered feedback summaries |

## 9. Engineering Decisions

### In-Memory Frontend Caching

Implemented lightweight client-side caching using JavaScript plain objects declared outside function declarations.

Previously fetched faculty analytics are stored and reused across function calls, avoiding unnecessary API requests when administrators navigate between faculty members.

This approach reduces redundant network requests during repeated analytics access without introducing an additional caching library.

### MongoDB Aggregation Pipelines

The backend analytics implementation uses MongoDB aggregation pipelines instead of iterative JavaScript-based processing.

This reduces unnecessary data transfer and application-side computation by processing analytical operations closer to the database.

The optimization improved dashboard API response time by approximately 45%.

### AI-Powered Analytical Summaries

Integrated OpenRouter with GPT-3.5 Turbo to generate summaries using faculty performance analytics.

This provides administrators with summarized insights that complement numerical evaluation metrics.

### Role-Based Access Control

The application separates faculty and administrator workflows through authenticated backend APIs and role-based authorization.

### Excel-Based Feedback Export

Integrated ExcelJS to generate downloadable Excel reports from collected academic feedback data.

The feature transforms feedback records into structured spreadsheet files, making it easier for administrators to review, analyze, and maintain academic feedback reports outside the application.

## 10. API Documentation

The frontend communicates with the backend through RESTful APIs.

The major API categories include:

| API Category   | Responsibility                               |
| -------------- | -------------------------------------------- |
| Authentication | Login, logout, and session management        |
| Faculty        | Faculty-related operations                   |
| Subjects       | Subject management                           |
| Feedback       | Feedback link generation and submission      |
| Analytics      | Faculty-wise and overall performance metrics |
| AI Summary     | AI-generated analytical summaries            |

For complete endpoint documentation and backend implementation details, refer to the [Feedback-B repository](https://github.com/PSD24-art/Feedback-B).

## 11. Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Clone Repository

```bash
git clone https://github.com/PSD24-art/Feedback-F.git
```

Navigate to the project directory:

```bash
cd Feedback-F
```

### Install Dependencies

```bash
npm install
```

### Environment Configuration

Configure the backend API base URL using the environment variable expected by the frontend API configuration.

Create a `.env` file in the frontend root directory.

```env
# Add the frontend API base URL
# using the variable name expected by the application
```

### Run Development Server

```bash
npm start
```

The application will be available at the development URL provided by the frontend development server.

## 12. Deployment & Infrastructure

The application is deployed and accessible through Render.

| Component        | Platform   |
| ---------------- | ---------- |
| Frontend Hosting | Render     |
| Backend Hosting  | Render     |
| Database         | MongoDB    |
| AI Integration   | OpenRouter |

**Live Application:** https://feedback-f.onrender.com

## 13. Testing & Quality

The frontend communicates with backend REST APIs and supports the application's major academic workflows.

Testing considerations include:

- Authentication and role-specific navigation.
- Feedback form submission workflows.
- Dashboard analytics retrieval.
- Faculty performance comparisons.
- Reusing cached analytics data.
- API error and response handling.
- Responsive UI behavior.

## 14. Limitations & Roadmap

Potential future enhancements include:

- Advanced analytics visualizations.
- Exportable feedback reports in PDF and Excel formats.
- Historical faculty performance comparisons.
- Enhanced dashboard filtering.
- Automated email notifications.
- Mobile application support.

## 15. Demo Credentials

Use the following credentials to explore the live application.

### Faculty Account

| Field    | Credentials    |
| -------- | -------------- |
| Username | `kkmohod@tiet` |
| Password | `kkmohod`      |

### Administrator Account

| Field    | Credentials    |
| -------- | -------------- |
| Username | `pratham@tiet` |
| Password | `psd`          |

**Live Application:** https://feedback-f.onrender.com

> These credentials are provided for demonstration and evaluation purposes only and that's why kept minimal.
