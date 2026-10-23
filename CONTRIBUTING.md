# Contributing to GitHero

Thank you for your interest in contributing to GitHero! GitHero is an open-source, gamified Git learning and version control puzzle platform.

## Code of Conduct

We are committed to providing a welcoming and inspiring community for all contributors. Please treat fellow developers with respect, empathy, and professional courtesy.

## Development Workflow

1. Fork the repository and create your branch from `master`.
2. Ensure you have Node.js `v18.0.0` or higher installed.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy the environment configuration template:
   ```bash
   cp .env.example .env
   ```
5. Run tests before writing code:
   ```bash
   npm run test:all
   ```

## Pull Request Guidelines

- Use conventional commits format: `feat:`, `fix:`, `test:`, `refactor:`, `docs:`, `ci:`.
- Maintain test coverage for all new features and bug fixes.
- Ensure all test suites pass without warnings:
   ```bash
   npm run test:all
   ```
- Verify TrainPlex measurement compliance:
   ```bash
   npm run measure:trainplex
   ```
- Keep pull requests focused on a single responsibility.
