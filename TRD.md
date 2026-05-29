# Executive Summary  
The backend architecture for the K–12 adaptive LMS is designed as a scalable, modular service-oriented system built on a standard REST API and a relational database.  We favor a **modular monolith** or small microservices approach initially (to simplify development) with clear boundaries (authentication, user/class management, content/assignment services) that can evolve to full microservices as load grows【31†L807-L814】【31†L927-L934】.  Front-ends (web/mobile UI) communicate via an API gateway or load balancer to stateless backend services.  Data storage is in a relational DB (e.g. PostgreSQL) with caching (e.g. Redis) to accelerate reads【36†L1-L4】.  The system integrates Google’s Gemma-4 AI model (Gemma‑4 E2B) for adaptive quizzing and summarization tasks【17†L312-L320】.  Security and compliance (e.g. India’s DPDP Act requiring parental consent for minors) are built-in: all data in transit and at rest is encrypted, RBAC enforces least privilege, and sensitive student data is tagged and erased per policy【22†L917-L924】.  The architecture supports horizontal scaling (auto-scaling server instances, read-replica DBs) and high availability.  CI/CD pipelines automate testing and deployment.  Key design choices (stateless JWT auth, RESTful JSON APIs, single primary database, use of managed services) balance reliability, performance, and maintainability without unnecessary complexity.

```mermaid
flowchart LR
  subgraph Frontend
    A[Client Apps (Web/Mobile)]
  end
  subgraph Backend
    direction TB
    B[Load Balancer / API Gateway]
    B --> Auth[Auth Service]
    B --> UserSvc[User/Class Service]
    B --> ContentSvc[Content & Assignment Service]
    B --> AnalyticsSvc[Analytics/Report Service]
    Auth -- DB lookup --> RDS[(Relational DB)]
    UserSvc -- DB lookup --> RDS
    ContentSvc -- DB lookup --> RDS
    AnalyticsSvc -- DB lookup --> RDS
    Auth -- Cache --> Redis[(In-memory Cache)]
    UserSvc -- Cache --> Redis
    ContentSvc -- Cache --> Redis
    ContentSvc --🐑Sync--> Gemma[Gemma-4 AI Engine]
    ContentSvc -- SMS/Email --> Notify[Notification Service]
    ContentSvc -- Queue --> Queue[Message Queue]
  end
  subgraph External
    Gemma
    Notify
    DataLake[(Audit/Logs)]
  end
```

**Diagram:** High-level system architecture – web/mobile clients talk to an API gateway, which routes requests to backend services (auth, user/class management, content/assignments, analytics). Services read/write from a shared relational DB (with Redis for caching) and integrate with external AI and notification systems.

## Frontend Responsibilities  
The frontend (web or mobile app) handles all user interaction and presentation logic.  It **renders UI and performs client-side validation**, translating user actions into API calls.  Responsibilities include:  
- **User Interface & Workflows:** Login screens, dashboards (students, teachers, principals), content viewers, quiz interfaces.  
- **Client-side Validation:** Preliminary checks on form input (e.g. ensuring required fields are nonempty) before sending data to backend.  
- **State Management:** Storing and refreshing authentication tokens (access/refresh), managing session state.  
- **Consuming APIs:** Calling REST endpoints for data (users, classes, content, quizzes). It should handle pagination (e.g. `limit`/`offset`) for lists【44†L525-L532】.  
- **Security in UI:** Storing tokens in secure ways (e.g. HTTP-only cookies for refresh tokens, in-memory or secure storage for short-lived access tokens) and ensuring sensitive data is not exposed in the DOM or URLs.  

All complex logic (business rules, adaptive algorithms) resides in backend; the frontend remains a thin client focusing on UX and rendering.

## Backend Responsibilities  
The backend implements core business logic, data management, and integrations.  Key responsibilities include:  

- **Authentication & Authorization:** Handling login, logout, token issuance and revocation, role-based access control (RBAC) for student/teacher/parent/principal.  
- **User & Domain Management:** CRUD operations for users, schools, classes, enrollments. Enforce policies like only teachers can create classes and only assigned students can join class.  
- **Content & Assignments:** Storing and serving notes, slides, videos; creating/editing assignments/quizzes. Enforcing that only teachers upload content or assign quizzes to their classes.  
- **Adaptive Quiz Engine:** Generating quizzes using Gemma-4 (via a backend AI service), scoring answers, updating each student’s knowledge profile. Because Gemma calls can be slow, the backend should enqueue quiz requests and handle responses asynchronously (202 Accepted + polling pattern【5†L480-L489】).  
- **Attendance/Grading:** Recording attendance, grades, and computing analytics. Backend enforces grading logic and aggregation.  
- **Notifications:** Sending email/SMS alerts (e.g. low attendance, upcoming due dates) via a notifications service or queue.  
- **Parental Consent Handling:** Applying DPDP rules – e.g. marking student profiles as “read-only” until verifiable parental consent is recorded (to comply with laws【22†L917-L924】).  
- **APIs for Frontend:** Exposing RESTful endpoints for all above operations (see API section below). The backend returns JSON objects and standard HTTP status codes.

Overall, the backend is stateless (aside from the database) and horizontally scalable. State like sessions and token blacklists can be stored in Redis.

## Database Schema Proposal  

```mermaid
erDiagram
    USER {
        uuid id PK "User ID"
        string name
        string email
        string password_hash
        enum role "student/teacher/parent/principal"
        bool consent_given "Parental consent for minors"
    }
    SCHOOL {
        uuid id PK
        string name
    }
    CLASS {
        uuid id PK
        string name
        uuid school_id FK
        uuid teacher_id FK
    }
    CLASS_MEMBER {
        uuid id PK
        uuid class_id FK
        uuid student_id FK
    }
    CONTENT {
        uuid id PK
        uuid class_id FK
        uuid teacher_id FK
        string type "video/docs/etc"
        string title
        string url
        timestamp uploaded_at
    }
    ASSIGNMENT {
        uuid id PK
        uuid class_id FK
        enum type "quiz/homework"
        date due_date
        string title
    }
    QUESTION {
        uuid id PK
        uuid assignment_id FK
        text prompt
        enum answer_type "single/multiple"
    }
    CHOICE {
        uuid id PK
        uuid question_id FK
        text text
        bool is_correct
    }
    QUIZ_RESULT {
        uuid id PK
        uuid assignment_id FK
        uuid student_id FK
        numeric score
        timestamp taken_at
    }
    ATTENDANCE {
        uuid id PK
        uuid class_id FK
        uuid student_id FK
        date date
        bool present
    }
    PARENT_CHILD {
        uuid parent_id FK
        uuid child_id FK
    }

    SCHOOL ||--o{ CLASS : contains
    USER ||--o{ CLASS_MEMBER : student
    CLASS ||--o{ CLASS_MEMBER : member
    CLASS }|--|| USER : taught_by
    CLASS ||--o{ CONTENT : contains
    USER ||--o{ CONTENT : uploaded
    CLASS ||--o{ ASSIGNMENT : assignments
    USER ||--o{ ASSIGNMENT : creates
    ASSIGNMENT ||--o{ QUESTION : questions
    QUESTION ||--o{ CHOICE : choices
    ASSIGNMENT ||--o{ QUIZ_RESULT : results
    USER ||--o{ QUIZ_RESULT : attempts
    CLASS ||--o{ ATTENDANCE : attendance
    USER ||--o{ ATTENDANCE : record
    USER ||--o{ PARENT_CHILD : parent
    USER ||--o{ PARENT_CHILD : child
```

*Figure: Entity-Relationship diagram (simplified). Tables for users (with role and consent flag), schools, classes, class enrollments, content items, assignments/quizzes, questions/choices, quiz results, attendance, and parent–child links.*  

The following table summarizes key tables, fields and constraints:

| Table           | Columns & Constraints                                                                                                                                           | Keys/Indexes                                     |
|-----------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------|
| **users**       | `id` (UUID, PK), `name`, `email` (unique), `password_hash`, `role` (enum: student/teacher/parent/principal), `consent_given` (bool)                              | PK(id); UNIQUE(email)                            |
| **schools**     | `id` (UUID, PK), `name`                                                                                                                                        | PK(id)                                           |
| **classes**     | `id` (UUID, PK), `name`, `school_id` (FK→schools.id), `teacher_id` (FK→users.id)                                                                                | PK(id); FK(school_id); FK(teacher_id); INDEX(school_id) |
| **class_members** | `id` (UUID, PK), `class_id` (FK→classes.id), `student_id` (FK→users.id)                                                                                         | PK(id); FK(class_id); FK(student_id); UNIQUE(class_id, student_id) |
| **content**     | `id` (UUID, PK), `class_id` (FK→classes.id), `teacher_id` (FK→users.id), `type`, `title`, `url`, `uploaded_at` (timestamp)                                         | PK(id); FK(class_id); FK(teacher_id); INDEX(class_id) |
| **assignments** | `id` (UUID, PK), `class_id` (FK→classes.id), `type` (enum: quiz/homework), `due_date`, `title`                                                                  | PK(id); FK(class_id); INDEX(class_id)            |
| **questions**   | `id` (UUID, PK), `assignment_id` (FK→assignments.id), `prompt`, `answer_type` (enum)                                                                            | PK(id); FK(assignment_id)                        |
| **choices**     | `id` (UUID, PK), `question_id` (FK→questions.id), `text`, `is_correct`                                                                                           | PK(id); FK(question_id); INDEX(question_id)      |
| **quiz_results**| `id` (UUID, PK), `assignment_id` (FK→assignments.id), `student_id` (FK→users.id), `score` (numeric), `taken_at` (timestamp)                                        | PK(id); FK(assignment_id); FK(student_id); INDEX(assignment_id), INDEX(student_id) |
| **attendance**  | `id` (UUID, PK), `class_id` (FK→classes.id), `student_id` (FK→users.id), `date`, `present`                                                                      | PK(id); FK(class_id); FK(student_id); UNIQUE(class_id, student_id, date) |
| **parent_child**| `parent_id` (FK→users.id), `child_id` (FK→users.id) – composite PK(parent_id, child_id)                                                                          | PK(parent_id, child_id); FK(parent_id); FK(child_id) |

All IDs use a UUID or big-integer primary key.  Foreign keys ensure referential integrity. Indexes on foreign keys speed queries (e.g. listing a class’s assignments or a student’s attendance). Unique constraints prevent duplicate enrollments.  This normalized design avoids redundancy and supports efficient joins.  

## API Structure  
The backend exposes a RESTful JSON API.  Key design points: use **plural resource names**, standard HTTP verbs/status codes, and JSON request/response schemas【4†L280-L287】【5†L432-L440】.  We return 200/204 for success, 201 Created on resource creation, and 400/404/401/403 on errors.  Error responses follow a consistent structure (e.g. fields like `error`, `message`, `code`, etc.)【8†L217-L220】.  Listing endpoints use pagination (`?limit=&offset=`)【44†L525-L532】.  Example endpoints:  

- **Authentication:**  
  - `POST /auth/login` – body: `{ email, password }`. Returns `{ accessToken, refreshToken }`. (201 Created or 200 OK; 401 for bad credentials).  
  - `POST /auth/refresh` – body: `{ refreshToken }`. Returns new `{ accessToken, refreshToken }`. Use refresh-token rotation. (200 OK or 401 if refresh invalid【47†L1-L4】).  
  - `POST /auth/logout` – invalidates the refresh token (200 OK).  
- **Users:**  
  - `GET /users/me` – returns current user’s profile (200 OK).  
  - `GET /users` – (admin) list users, e.g. `?role=student&limit=25&offset=0`. Returns paginated list (200 OK).  
  - `GET /users/{id}` – get user by ID (200 or 404).  
  - `POST /users` – create user (201 Created) – body includes name, email, role, etc.  
  - `PATCH /users/{id}` – update profile (200 OK). Users can update their own info; admins can update others.  
- **Schools & Classes:**  
  - `GET /schools` – list schools (supports pagination).  
  - `POST /schools` – create a school (admin) (201).  
  - `GET /schools/{id}/classes` – list classes in a school (200).  
  - `POST /classes` – create a class (teacher or admin) with `{ name, school_id }` (201).  
  - `GET /classes/{id}` – get class details (200 or 404).  
  - `PATCH /classes/{id}` – update class (e.g. change name, teacher) (200).  
  - `POST /classes/{id}/members` – add students to class (200 or 204). Body: list of student IDs.  
  - `GET /classes/{id}/members` – list students in a class.  
- **Content Management:**  
  - `GET /classes/{id}/contents` – list content items for a class (200, paginated).  
  - `POST /classes/{id}/contents` – upload content (teacher) (201). Accepts metadata (type, title, plus file upload via URL or form-data).  
  - `GET /contents/{id}` – fetch content metadata or URL (200 or 404).  
  - `PATCH/DELETE /contents/{id}` – update metadata or delete (teacher only).  
- **Assignments & Quizzes:**  
  - `GET /classes/{id}/assignments` – list assignments (200).  
  - `POST /classes/{id}/assignments` – teacher creates a new quiz/homework (201). Body: `{ title, type, due_date }`.  
  - `GET /assignments/{id}` – get assignment details, including questions (200 or 404).  
  - `POST /assignments/{id}/quiz` – student submits quiz answers. Body: `{ answers: [...] }`. Returns `{ score, correctAnswers, skillsUpdate }`. (If processing is asynchronous, return 202 Accepted with a status link【5†L492-L500】.)  
  - `GET /assignments/{id}/results` – (student) view their results (200).  
- **Attendance:**  
  - `GET /classes/{id}/attendance?date=YYYY-MM-DD` – list attendance for a date (200).  
  - `POST /classes/{id}/attendance` – teacher submits attendance. Body: `{ date, presentStudentIds: [...], absentStudentIds: [...] }`. (200).  
- **Parents & Reports:**  
  - `GET /parents/{id}/children` – list a parent’s linked children (200).  
  - `GET /students/{id}/grades` – (parent/teacher) view student’s grades (200).  
  - Additional endpoints for analytics or reports can be added (e.g. `/analytics/school/{id}`).

All responses use JSON.  Pagination uses `limit` and `offset` query parameters【44†L525-L532】.  We validate input and return 4xx errors for bad requests, with consistent error JSON【8†L217-L220】.  Example error format:
```json
{
  "error": "BadRequest",
  "message": "Missing required field: email",
  "code": 400,
  "path": "/users",
  "requestId": "..."
}
```
Status codes follow RFC conventions (400 for validation, 401 Unauthorized, 403 Forbidden, 404 Not Found).

## Authentication Strategy  
We use OAuth2/OIDC-style token authentication with JWT access tokens and refresh tokens【47†L1-L4】. Typical flow: users log in (username/password or SSO) via `POST /auth/login`, the server verifies credentials and issues a **short-lived JWT access token** (e.g. expires in minutes) and a **longer-lived refresh token**.  The access token (bearer token) is presented in `Authorization: Bearer` headers for API calls.  Since access tokens are bearer and stateless, we keep them short to limit risk【46†L1-L4】. The refresh token (typically stored in an HttpOnly secure cookie) allows the client to obtain a new access token without reauthenticating, balancing security and convenience【47†L1-L4】.  

Key points: use the **Authorization Code flow with PKCE** for frontend apps【12†L438-L446】. This avoids sending tokens in URLs.  On each refresh, we issue a new refresh token and invalidate the old one (rotation) to mitigate stolen tokens. We track revoked tokens server-side (e.g. in Redis) to support logout and revocation.  Password resets, account activation, and email verification endpoints are also provided. Multi-factor authentication (MFA) can be added if needed. All token handling (storage, refresh, revocation) follows best practices to prevent abuse【12†L438-L446】【47†L1-L4】.

## Third-Party Dependencies  
We use several external services/libraries to accelerate development, each chosen for maturity and fit:

| Dependency            | Purpose                                                    | Alternatives          | Risks/Notes                                                 |
|-----------------------|------------------------------------------------------------|-----------------------|-------------------------------------------------------------|
| **Google Gemma-4 E2B**| On-device large-language model for summarization & quizzes | OpenAI GPT-4, Cohere  | Capable of reasoning and summarization【17†L312-L320】; open-weights for custom deployment. Risk of hallucinations; results treated as suggestions. Privacy of prompts must be ensured (DPDP). |
| **Relational DB (SQL)** (e.g. PostgreSQL/Aurora)| Main data store for users, content, grades | MySQL, Amazon Aurora  | Strong consistency, complex queries, transactions. Use managed DB with multi-AZ for HA. Consider sharding by school if scale demands. Read replicas offload heavy queries【53†L110-L119】. |
| **Cache (Redis/ElastiCache)** | In-memory cache for sessions, frequently-read data  | Memcached             | Speeds up repeated reads (cache-aside)【35†L1-L4】. Use Redis with persistence for robustness. Key expirations to auto-clear stale data. Risk of stale cache if not invalidated properly. |
| **Message Queue (e.g. RabbitMQ/SQS)** | Async tasks (e.g. email sending, quiz processing) | Kafka, Google PubSub  | Decouples tasks. Ensures spikes are buffered (e.g. many simultaneous quiz requests). Risk: added complexity; ensure idempotent consumers. |
| **Object Storage (S3/GCS/AzureBlob)**| Store uploaded content (videos, docs) | Local storage (not recommended) | Durable, scalable storage for large files. Use CDN (CloudFront) in front for fast global delivery. Ensure proper ACLs. |
| **Notification Service** (e.g. SendGrid, Twilio) | Email/SMS alerts (password resets, alerts) | Postmark, AWS SES      | Outsourced email/SMS to reliable provider. Compare pricing/delivery. Must handle user opt-out and comply with privacy (DPDP). |
| **Logging/Monitoring** (e.g. Prometheus, ELK, Datadog) | Collect metrics, logs, alerts         | NewRelic, AWS CloudWatch | Centralized logs and metrics for debugging and SRE. Set alerts on errors, latency. Risk: information overload; focus on key SLIs. |
| **Kubernetes / Docker**    | Container orchestration (optional)                 | ECS, GKE, serverless  | Enables immutable deployments and auto-scaling. Has operational overhead. Simpler managed PaaS (Heroku, AWS Beanstalk) could be used initially. |
| **Identity/Auth library** (e.g. OAuth framework) | Implement JWT/OAuth2 securely       | Auth0, Keycloak       | Use proven libraries to avoid security flaws. If self-hosted, ensure constant security patching. |

Each dependency is chosen for robustness. Alternatives are noted for risk analysis – e.g., using a different LLM can change performance or cost. Vendors should have uptime SLAs. Any third-party introduces a dependency on external uptime and changes (e.g. API version changes). We should isolate such integrations behind service interfaces for easier swapping if needed.

## Scalability Considerations  
We anticipate potential growth (many schools/records), so we design for **scale and reliability**. Key strategies:

- **Horizontal Scaling:** Application services run in a cluster behind a load balancer. Each service should be stateless so we can increase instances (pods/VMs) on demand (using Auto Scaling Groups or Kubernetes HPA). This provides fault tolerance and “unlimited” growth【53†L149-L156】.  We prefer horizontal scaling over vertical whenever possible【53†L149-L156】.
- **Database Scaling:** The primary DB is the bottleneck. We use **read replicas** (PostgreSQL streaming replicas or AWS RDS read replicas) to offload heavy read queries (e.g. analytics, reports)【53†L110-L119】. Critical writes go to the primary. If one DB cannot scale vertically enough, consider sharding (e.g. partition by school) or moving to a distributed DB. For HA, enable multi-AZ or a failover replica.
- **Caching:** Use Redis/Memcached to cache frequent reads (e.g. user sessions, content metadata) reducing DB load【35†L1-L4】【36†L1-L4】. Implement a cache-aside pattern: on a cache miss, query the DB and populate cache【34†L225-L233】. Cache static content via a CDN.
- **Load Balancing:** Place an HTTP/HTTPS load balancer (AWS ELB/ALB or GCP Load Balancer) in front of API servers. It distributes traffic and performs health checks. The load balancer also terminates SSL/TLS.
- **Autoscaling:** Define metrics (CPU, request rate) to trigger scaling. Use cloud auto-scaling to add servers during high load and remove them when idle.
- **Database Sharding/Partitioning:** Initially, a single logical DB (possibly multi-tenant by school_id) suffices. If we near the limits, we can partition by school or use separate DB instances per large tenant. This is complex, so we plan this only if needed.
- **Monitoring & SLOs/SLIs:** Implement monitoring (Prometheus/Grafana, CloudWatch) for key SLIs: e.g. API latency (p95), error rate (5xx), database replication lag. Set SLOs like “99% of requests respond <300ms” or “>99.9% uptime”【40†L153-L161】. Track these in dashboards and alert on breaches (95th percentile latency, error spikes). Periodically review SLOs with stakeholders.
- **Caching and CDN:** Use CDN (e.g. CloudFront) for static assets (videos, images) to reduce backend load and latency. Configure aggressive caching headers for content.
- **Backpressure & Async:** For heavy tasks (e.g. running an AI quiz), use asynchronous patterns (202 responses, queues). This prevents threads from blocking and allows the system to absorb bursts.
- **Resource Isolation:** If microservices, scale them independently. For example, if quiz/AI load spikes, scale the quiz service separately without touching the user management service.

**Citation:** AWS recommends using horizontal scaling and read replicas for scalability【53†L110-L119】【53†L149-L156】. Caching “greatly improves performance” by offloading the DB【35†L1-L4】【36†L1-L4】.

## Deployment & CI/CD  
We adopt a modern CI/CD pipeline:  

- **Version Control:** All source code and configs (including infrastructure-as-code) are in Git. Each service has its repo, with semantic versioning. Branching follows GitFlow or trunk-based development.  
- **Automated Builds & Tests:** On each commit/PR, the CI runs unit/integration tests (100% test coverage for critical logic), linter and security scans. We “fail fast” on errors【55†L165-L172】 to catch regressions early.  
- **Containerization:** Services are packaged as Docker images. The CI tags images by commit/SHA. Container registries (e.g. AWS ECR, DockerHub) store builds. Immutable images prevent drift between environments.  
- **Staging and Production:** We deploy via CD pipeline (e.g. GitHub Actions, Jenkins, GitLab CI). On merging to main, images are deployed to a staging cluster and smoke-tested. After validation, deploy to prod (canary or blue-green). We use feature flags for incremental rollouts【55†L179-L184】.  
- **Infrastructure as Code:** Cloud resources (VPCs, DB instances, clusters) are defined in Terraform/CloudFormation. Deployments update infra in a controlled way.  
- **Continuous Delivery:** Automate end-to-end deployment (build → test → deploy). Pipeline is version-controlled (pipeline-as-code)【55†L185-L190】. After initial rollout, changes flow into production within minutes/hours, not weeks.  
- **Rollback & Fail-safes:** Every deploy is reversible. We can revert container tags or roll back infrastructure if needed. Use database migrations tools (Flyway/Liquibase) to apply schema changes in versioned, transactional way.  
- **Monitoring Pipeline:** The CI/CD system logs and alerts on pipeline failures. We measure deployment frequency and failure rates (DevOps KPIs).  

## Security Considerations  
Security is paramount given sensitive student data and privacy laws. Measures include:

- **Transport Encryption:** All communication uses HTTPS/TLS. No plaintext endpoints.  
- **Authentication & Access Control:** Enforce RBAC per endpoint. E.g. only teachers can call “create assignment”. On every request, validate the JWT and permissions. Verify that users can only access their own data (e.g. a student only their own grades) to prevent Broken Object Level Authorization (BOLA)【8†L217-L220】.  
- **Input Validation:** Strictly validate and sanitize all inputs (reject overly long or malicious input) to prevent injection. Use parameterized queries/ORM to avoid SQL injection. Avoid rendering user HTML directly (prevent XSS).  
- **OWASP Top 10:** Address common API vulnerabilities: authenticate all endpoints, enforce least privilege, throttle or captcha login to prevent brute force, and guard against mass assignment.  
- **Data Encryption:** Encrypt PII at rest (database encryption) and use field-level encryption for highly sensitive fields (e.g. store password hashes with salt). Use a managed secret store for credentials.  
- **Logging & Auditing:** Log all admin actions (user creation, grade changes) with userID and timestamp. Maintain an audit trail for compliance. Logs should exclude sensitive data.  
- **Parental Consent Compliance:** Per India’s DPDP Act, we obtain and verify parental consent before processing a child’s data【22†L917-L924】. If no consent, restrict the child’s account to minimal functionality. Allow parents to review and withdraw consent.  
- **Dependency Security:** Only use vetted libraries. Regularly run dependency scans (e.g. Snyk). Lock gem versions to avoid supply-chain attacks.  
- **Secrets Management:** Store API keys, DB credentials, and Gemma keys in a secrets manager (e.g. AWS Secrets Manager) and not in code. Rotate keys periodically.  
- **Security Testing:** Penetration test critical flows (login, auth). Use static analysis (SAST) and dynamic analysis tools (DAST).  
- **Rate Limiting:** To prevent abuse (DDoS), apply rate limits per IP/user (e.g. 100 requests/min). Consider captchas for endpoints like login if needed.  
- **Session Security:** Set `HttpOnly` and `Secure` flags on cookies. Protect against CSRF if using cookies (anti-CSRF tokens).  
- **Regular Updates:** Keep servers and dependencies updated. Apply security patches promptly.

## Migration / Backup Strategy  
To guard data integrity and support upgrades:  

- **Backups:** Use automated daily backups/snapshots of the database. Retain backups for a suitable period (e.g. 30 days) to allow point-in-time recovery. Test restores periodically.  
- **Disaster Recovery:** If running in cloud, leverage multi-region or multi-AZ for failover. Maintain a replica of production in a separate region for critical failures.  
- **Schema Migrations:** Use a versioned migration tool (Flyway/Liquibase) so that database schema changes are scripted and reviewable. Apply migrations in a CI/CD stage before code deploy. Always back up before destructive migrations. For major schema changes, use rolling DB changes (e.g. expand schema, deploy, migrate data, then clean up).  
- **Data Retention:** Even though unspecified, assume compliance requirements (e.g. retain records for 7 years typical in education). Configure automated data archival for old logs and less-frequently used data. Implement “soft delete” flags for records, allowing restoration if needed, subject to purge policies.  
- **Export/Import:** Provide tools or scripts to export data (e.g. CSV) for migration to a new system. Design data formats to be self-describing where possible.  
- **Testing:** Migrations should be tested on a staging copy of production data. Use continuous integration to apply migrations to a staging DB on every build.  

## Operational Runbook Highlights  
The runbook (SOP) ensures smooth day-to-day operations:

- **Monitoring Dashboard:** Maintain dashboards for system health: CPU/memory of servers, DB replication lag, API error rates, AI service queue length, authentication failures, etc.  
- **Alerts:** Configure alerts for key SLO violations and faults (e.g. >5% error rate in a minute, DB down, high latency, message queue backlog). Define severity levels and escalation paths.  
- **On-Call Rotations:** Backend engineers rotate on-call duty. Clear procedures: first assess alerts, then escalate to senior engineers or cloud provider if needed.  
- **Incident Response:** For critical incidents (downtime), follow a blameless postmortem process. Document steps to investigate (logs, metrics), rollback if needed, and communicate status.  
- **Routine Tasks:** 
  - **Capacity Planning:** Periodically review capacity (DB size, disk usage, memory). Scale up infra before hitting limits.  
  - **Log Management:** Rotate and archive logs. Ensure log storage (ELK or S3) does not fill up.  
  - **Certificate Rotation:** Track TLS certificates’ expiration and renew well in advance.  
  - **Dependency Updates:** Quarterly review of third-party components for updates and security patches.  
  - **Gemma Model Maintenance:** Monitor model performance. Plan for periodic model retraining or replacement if better versions appear.  
  - **Consent Reviews:** If user withdraws consent or reaches age of majority, trigger data erasure workflows.  
- **Contact Points:** List of responsible personnel and cloud provider support contacts. Document VPN or console access procedures.  

In summary, this design uses proven practices (RESTful API design【4†L280-L287】【5†L432-L440】, JWT auth【47†L1-L4】, caching【35†L1-L4】【36†L1-L4】, scalable cloud architecture【53†L110-L119】【53†L149-L156】) and focuses on maintainability and compliance. By avoiding premature microservice complexity and emphasizing monitoring and adaptability, we ensure a stable backend that can grow with the user base.

