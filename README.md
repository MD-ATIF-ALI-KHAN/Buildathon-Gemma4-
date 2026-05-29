# K-12 Adaptive LMS Platform

## Problem Statement
K-12 schools often rely on fragmented tools that deliver one-size-fits-all learning. Teachers spend significant time on manual tasks (attendance, grading, reporting), principals lack a unified school health view, and parents have limited real-time visibility into student progress. This leads to lower personalization, slower interventions, and reduced engagement.

## Solution Overview
This project provides a unified, role-based LMS with adaptive learning workflows:

- Students receive AI-assisted practice, summaries, and personalized study plans.
- Teachers manage content, attendance, and grades with automation and analytics.
- Principals view school-wide performance dashboards and intervention signals.
- Parents access real-time progress, attendance, and teacher feedback.

The system is designed as a modular monolith with clear service boundaries, a REST API, and a relational database. AI workloads (Gemma-4 E2B) are handled asynchronously. Security and compliance are enforced with RBAC, consent gating for minors, and audit logging.

## Repository Structure

- Frontend/ - Web application (role-based dashboards)
- backend/ - API services (NestJS)
- PRD.md - Product requirements
- TRD.md - Technical requirements

## Key Features (MVP)

- Role-based dashboards for students, teachers, principals, and parents
- Content library for class materials
- Adaptive assessments and study plans
- Attendance, grades, and analytics
- AI summarization for lesson notes
- Privacy compliance and parental consent handling

## Technology Summary

- Backend: NestJS (TypeScript)
- Database: PostgreSQL
- Cache: Redis
- Queue: RabbitMQ/SQS (async jobs)
- Storage: Object storage for media
- AI: Gemma-4 E2B for summarization and quiz support

## Next Steps

- Stabilize core APIs and database schema
- Implement role-based access policies end-to-end
- Wire frontend to backend after API stabilization
