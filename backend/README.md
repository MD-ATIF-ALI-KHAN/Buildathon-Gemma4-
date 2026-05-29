# K-12 Adaptive LMS Backend

Backend service for the K-12 Adaptive LMS platform. This is a modular monolith built with NestJS and a relational database (PostgreSQL), designed for clear service boundaries, scalable growth, and strong security controls.

## Goals

- Provide role-based APIs for students, teachers, principals, and parents.
- Support content management, assignments, attendance, grades, and analytics.
- Integrate adaptive learning features using Gemma-4 (AI summarization and quiz generation).
- Enforce compliance requirements (parental consent and data protection).

## Architecture Summary

- Modular monolith with distinct modules for auth, users, classes, content, assignments, attendance, grades, analytics, notifications, and AI.
- Stateless API using JWT access tokens and refresh tokens with rotation.
- Relational DB (Postgres) with clear FK relationships.
- Queue + async processing for AI and notification workloads.

## Current Status

- Auth: JWT login, refresh, logout (in-memory refresh tokens for now).
- Users: /users/me protected endpoint with role info.
- Request correlation: request ID middleware and standardized error responses.

## Local Setup

1) Install dependencies

	 pnpm install

2) Create .env from .env.example

3) Run the dev server

	 pnpm start:dev

Base URL: /api

## Environment Variables

- PORT
- DATABASE_URL
- JWT_SECRET
- JWT_EXPIRES_IN
- JWT_REFRESH_SECRET
- JWT_REFRESH_EXPIRES_IN

## API Conventions

- JSON responses
- Pagination: limit and offset
- Standard error format:

	{
		"error": "BadRequest",
		"message": "Missing required field: email",
		"code": 400,
		"path": "/api/v1/users",
		"requestId": "..."
	}

## Core Modules

- Auth: login, refresh, logout, RBAC enforcement
- Users: profile and role management
- Schools, Classes, Enrollments: class rosters and school structure
- Content: materials and resources
- Assignments and Quizzes: quiz workflow and results
- Attendance and Grades: daily attendance and grading
- Analytics: principal and teacher dashboards
- Notifications: email and SMS alerts
- AI: summarization and adaptive quiz support

## Security Model

- JWT access tokens for APIs, refresh token rotation
- Role-based access control
- Ownership checks for class and student data
- Parental consent gating for minors
- Rate limiting on sensitive endpoints (AI and auth)

## Data Model (High-Level)

- Users, Schools, Classes, ClassMembers
- Content, Assignments, Questions, Choices, QuizResults
- Attendance, ParentChild

## Data Flow (Key Paths)

- Login: /auth/login -> tokens -> /users/me
- Content: teacher upload -> class content listing -> student access
- Quiz: assignment submission -> scoring or async processing -> results
- Analytics: aggregates from attendance, grades, and quiz results

## Roadmap (Backend)

1) Persist users, auth, and refresh tokens in DB/Redis
2) Implement schools, classes, enrollments
3) Content service and storage integration
4) Assignments, quizzes, and results
5) Attendance and grades
6) Analytics aggregation
7) Notifications
8) AI workflows with queue and async polling

## Notes

- Frontend integration will be wired after core API stabilization.
- Compliance and audit logging are non-negotiable (DPDP alignment).
