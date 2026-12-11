<div align="center">

# CodeMash Arena

**Code, Chat and Solve Together.**

A full-stack DSA practice and technical interview platform that brings online code execution, real-time communication, and collaborative coding into a single workspace.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-CodeMash%20Arena-16a34a?style=for-the-badge&logo=vercel&logoColor=white)](https://codemash-omega.vercel.app/)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonwebservices&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

[Live Application](https://codemash-omega.vercel.app/) · [Features](#features) · [Architecture](#system-architecture) · [Getting Started](#getting-started)

</div>

---

## Overview

CodeMash Arena (also known as LeetArena) is a collaborative coding platform designed for developers preparing for technical interviews, practicing Data Structures and Algorithms (DSA), and solving programming challenges with peers.

Unlike a conventional online judge, CodeMash Arena combines a browser-based coding environment with video conferencing, instant messaging, and managed collaboration sessions. Developers can work through algorithmic problems, execute solutions in an isolated environment, and communicate with an interview partner without switching between multiple applications.

The project also explores the infrastructure behind online code execution. Rather than relying exclusively on a third-party hosted compiler, it uses a **self-hosted Judge0 instance on AWS EC2**, backed by Docker, Redis, and PostgreSQL. This separates the execution workload from the main application and provides greater control over the execution environment.

## Features

| Feature | Description |
| --- | --- |
| **DSA practice** | Work through programming problems in a dedicated coding workspace. |
| **Multi-language execution** | Compile and run source code through a self-hosted Judge0 execution engine. |
| **Result evaluation** | View execution results as part of the problem-solving workflow. |
| **Collaborative sessions** | Create and join sessions for peer programming and mock interviews. |
| **Video conferencing** | Communicate face-to-face within a coding session using Stream Video. |
| **Instant messaging** | Discuss approaches and share feedback through integrated Stream Chat. |
| **Session management** | Discover active sessions and review recent sessions. Session hosts control termination. |
| **Authentication** | Authenticate users and manage identity through Clerk. |
| **Background processing** | Use Inngest for scheduled background workflows. |
| **Responsive interface** | A React-based interface styled with Tailwind CSS and DaisyUI. |

## Tech Stack

| Layer | Technologies | Responsibility |
| --- | --- | --- |
| Frontend | React.js, Tailwind CSS, DaisyUI | Coding interface and collaboration UI |
| Server-state management | TanStack Query | Data fetching, caching and synchronization |
| Backend | Node.js, Express.js | REST APIs and application logic |
| Application database | MongoDB | Application data and session persistence |
| Authentication | Clerk | User identity and authentication |
| Real-time communication | Stream Video, Stream Chat | Video calls and messaging |
| Background workflows | Inngest | Scheduled and background jobs |
| Code execution | Judge0 (self-hosted) | Multi-language code compilation and execution |
| Execution queue | Redis | Judge0 execution job queue |
| Execution database | PostgreSQL | Judge0 submission and execution data |
| Infrastructure | Docker, AWS EC2 | Containerized execution services and cloud hosting |
| Frontend deployment | Vercel | Hosting the web application |

## System Architecture

The system separates the application layer, real-time communication services, and code execution infrastructure into distinct responsibilities.

```mermaid
flowchart TD
    U[Developer / Browser] --> FE[React Frontend on Vercel]
    FE <--> API[Node.js / Express REST API]
    FE <--> CL[Clerk Authentication]
    FE <--> ST[Stream Video and Chat]
    API <--> ST
    API <--> DB[(MongoDB)]
    API <--> IN[Inngest Background Workflows]

    subgraph EC2["AWS EC2 - Dockerized Execution Infrastructure"]
        J[Judge0 API]
        R[(Redis Job Queue)]
        W[Judge0 Execution Workers]
        P[(PostgreSQL)]
        J --> R
        R --> W
        J <--> P
        W <--> P
    end

    API <--> J
```

*Logical component diagram: arrows describe service responsibilities and interactions, not a verified inventory of network routes or deployment configuration.*

### Code Execution Workflow

1. A developer selects a problem, chooses a supported language, and writes a solution.
2. The application submits the code and relevant execution inputs to Judge0.
3. Judge0 queues execution work using Redis.
4. An execution worker compiles the code where required and runs it in an isolated environment.
5. Judge0 records execution information and makes the result available to the application.
6. The coding interface displays the execution outcome for the developer to review.

```mermaid
flowchart LR
    A[Write Code] --> B[Submit for Execution]
    B --> C[Judge0 API]
    C --> D[Redis Queue]
    D --> E[Execution Worker]
    E --> F[Execution Result]
    F --> G[Display Outcome]
```

### Real-Time Collaboration

A collaboration session connects the coding workflow with communication services. Session records maintain the host, participant, status, and associated call identifier.

- **Create:** A host starts a coding session.
- **Join:** The backend validates the session status, host identity, and participant capacity before admitting another user.
- **Collaborate:** Participants discuss their solutions through video calls and instant messages.
- **End:** Only the host can terminate a session. The backend removes its associated Stream video call and chat channel and records the session as finished.

This lifecycle keeps session ownership and cleanup under application control while delegating real-time media and messaging to Stream.

## Engineering Highlights

- **Self-hosted execution infrastructure:** Judge0 runs on AWS EC2 with Docker, giving the project direct control over its execution service and runtime configuration.
- **Separation of concerns:** Application APIs, persistence, communication, and user-submitted code execution have distinct responsibilities.
- **Queue-backed processing:** Redis supports queued execution jobs, allowing compilation and execution work to be handled by dedicated workers.
- **Purpose-specific persistence:** MongoDB serves the application, while PostgreSQL supports the Judge0 execution subsystem.
- **Session authorization:** Backend validation enforces session participation and host-only termination rules.
- **Resource lifecycle management:** Ending a session triggers cleanup of its associated video and messaging resources.
- **Server-state synchronization:** TanStack Query supports consistent fetching and refreshing of application data.

> Isolated code execution reduces risk, but self-hosting alone does not guarantee security. A public execution service should also be hardened with appropriate resource limits, network restrictions, access controls, and regular security updates.

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB instance
- A Clerk application
- A Stream application with video and chat capabilities
- An Inngest development or production configuration
- A reachable Judge0 instance; Docker and Docker Compose are required if hosting it yourself

### Local Development

1. Clone this repository and navigate to the project directory.
2. Install dependencies for the frontend and backend using `npm install` in their respective package directories.
3. Configure the frontend and backend environment files with the required service credentials.
4. Make a Judge0 instance available to the application. When self-hosting, configure its Redis and PostgreSQL dependencies according to the [official Judge0 documentation](https://github.com/judge0/judge0).
5. Start the backend and frontend using the development scripts defined in their respective `package.json` files. Run `npm run` in each package directory to list the available scripts.
6. Open the local frontend URL reported by the development server.

### Environment Configuration

Configure the following settings using the exact variable names referenced by the application's source code or existing environment templates.

| Configuration | Purpose |
| --- | --- |
| Frontend API base URL | Connect the web application to the backend |
| Backend frontend-origin / CORS configuration | Allow requests from the intended frontend origin |
| MongoDB connection URI | Connect the backend to application persistence |
| Clerk public and secret credentials | Configure frontend authentication and backend identity integration |
| Stream API credentials | Enable chat, video and session-related service operations |
| Inngest configuration | Enable background workflows and event handling |
| Judge0 API endpoint and credentials, if required | Connect to the code execution engine |

The table describes configuration requirements rather than literal environment-variable names. Use the project's actual configuration files as the source of truth. Redis and PostgreSQL settings belong to the self-hosted Judge0 deployment.

> Never commit real credentials, secret keys, database connection strings, or private infrastructure configuration to GitHub.

## Deployment

| Component | Deployment |
| --- | --- |
| Web application | [Vercel](https://codemash-omega.vercel.app/) |
| Application API | Node.js / Express.js service |
| Code execution infrastructure | AWS EC2 with Docker |
| Application persistence | MongoDB |
| Judge0 dependencies | Redis and PostgreSQL |
| Authentication and communication | Clerk and Stream |
| Background processing | Inngest |

The frontend and execution engine are separately hosted. This allows the execution infrastructure to be maintained independently of the user interface.

## Use Cases

- Practicing DSA and preparing for technical coding rounds.
- Conducting peer-to-peer mock interviews.
- Pair programming and discussing algorithmic approaches.
- Learning how online judges, job queues, and execution workers interact.
- Exploring cloud-hosted and containerized full-stack architectures.

## Roadmap

The following are proposed extensions, not claims of already implemented functionality:

- [ ] Expand the DSA problem library across topics and difficulty levels.
- [ ] Add more test cases and richer submission analytics.
- [ ] Introduce progress tracking and personalized practice recommendations.
- [ ] Improve code execution observability and infrastructure monitoring.
- [ ] Extend collaborative interview tooling and session history.
- [ ] Add broader automated testing and execution-service hardening.

## Contributing

Ideas, bug reports, and suggestions are welcome. When proposing a change, describe the problem, the intended improvement, and how the change can be tested. Keep credentials and private infrastructure information out of commits and issue reports.

## Author

**Karan Mehta** — Full-Stack Developer

[LinkedIn](https://www.linkedin.com/in/karan-mehta-896153233/) · [Live Project](https://codemash-omega.vercel.app/)

---

<div align="center">

**Built to make coding practice more interactive, collaborative, and accessible.**

</div>
