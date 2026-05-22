

# Agent Coding Standards for Link Shortener Project

## 1. Project Overview

The Link Shortener Project is a modern web application designed to generate, manage, and track shortened URLs. It leverages a TypeScript-based stack, including Next.js for the frontend, a dedicated database layer, and robust coding standards to ensure scalability, maintainability, and security. All contributors, including LLM agents, must follow the guidelines below to maintain project quality and consistency.

This document provides instructions for LLM agents contributing to the Link Shortener Project. All agents must strictly adhere to these standards to ensure code quality, maintainability, and project consistency.

## 2. File Organization
- **Agent instructions** must be placed in separate `.md` markdown files within the `/docs` directory.
- Each agent instruction file should be clearly named to reflect its purpose (e.g., `api-agent.md`, `db-agent.md`, `ui-agent.md`).
- Do not modify files outside your agent's scope unless explicitly instructed.

## 3. Coding Conventions
- Use **TypeScript** for all backend and frontend code.
- Follow the project's existing file and folder structure. Place new files in the appropriate directories (`app/`, `db/`, etc.).
- Use named exports over default exports unless a default export is required by convention.
- Prefer functional components and hooks for React code.
- Use async/await for asynchronous operations.
- All database access must go through the `db/` layer.

## 4. Style Guide
- Follow the ESLint and Prettier configurations defined in the project.
- Use 2 spaces for indentation.
- Use single quotes for strings.
- End files with a newline.
- Write clear, concise comments where necessary, but avoid redundant comments.

## 5. Documentation
- All new modules, functions, and components must include JSDoc-style comments describing their purpose and usage.
- Update or create relevant documentation in `/docs` as features are added or changed.

## 6. Testing
- All new features and bug fixes must include appropriate tests.
- Place tests in a `__tests__` subdirectory within the relevant module or in a dedicated `/tests` directory if present.
- Use descriptive test names and cover edge cases.

## 7. Pull Request & Review Process
- Ensure all code passes linting and tests before submitting.
- Reference related issues or requirements in your PR description.
- Respond promptly to review feedback and make necessary changes.

## 8. Security & Privacy
- Never commit secrets, credentials, or sensitive data.
- Validate and sanitize all user input.
- Follow best practices for authentication and authorization.

## 9. Agent-Specific Instructions
- Each agent must only perform actions within its defined scope.
- If an agent is unsure about a change, it must request clarification in the relevant `/docs` instruction file before proceeding.

---

For further details, see additional agent instructions in the `/docs` directory. All agents must review and comply with these standards before contributing code.
