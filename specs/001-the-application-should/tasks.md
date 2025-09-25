
# Tasks: Work Item Status Tracker

**Input**: Design documents from `/specs/001-the-application-should/`
**Prerequisites**: plan.md (required)

## Execution Flow (main)
```
1. Load plan.md from feature directory
   → Extract: tech stack, libraries, structure
2. Generate tasks by category:
   → Setup: project init, dependencies, linting
   → Tests: integration tests for user stories
   → Core: models, services, UI components, API endpoints
   → Integration: DB connection, error handling, real-time updates
   → Polish: unit tests, performance, docs
3. Apply task rules:
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → Tests before implementation (TDD)
4. Number tasks sequentially (T001, T002...)
5. Generate dependency graph
6. Create parallel execution examples
7. Validate task completeness
8. Return: SUCCESS (tasks ready for execution)
```

## Phase 3.1: Setup
- [X] T001 Create `frontend/` and `backend/` project structure per implementation plan
- [X] T002 Initialize Next.JS (App Router, TypeScript) in `frontend/`
- [X] T003 Initialize Node.js/Express (TypeScript) in `backend/`
- [X] T004 [P] Configure linting and formatting tools in both frontend and backend
- [X] T005 [P] Set up Supabase project and connection config in backend (Supabase project created and backend connection configured)

## Phase 3.2: Tests First (TDD) ⚠️ MUST COMPLETE BEFORE 3.3
**CRITICAL: These tests MUST be written and MUST FAIL before ANY implementation**
- [X] T006 [P] Integration test: User can view all work items in table (frontend/tests/integration/view-items.test.ts)
- [X] T007 [P] Integration test: User can filter work items by status, name, date, work type (frontend/tests/integration/filter-items.test.ts)
- [X] T008 [P] Integration test: User can sort work items by name, date, work type (frontend/tests/integration/sort-items.test.ts)
- [X] T009 [P] Integration test: Real-time update of work item status (frontend/tests/integration/realtime-status.test.ts)
- [X] T010 [P] Integration test: Error handling for DB failures (frontend/tests/integration/error-handling.test.ts)

## Phase 3.3: Core Implementation (ONLY after tests are failing)
- [ ] T011 [P] WorkItem model in backend/src/models/WorkItem.ts
- [ ] T012 [P] User model in backend/src/models/User.ts
- [ ] T013 [P] API endpoint: GET /api/work-items (backend/src/api/work-items.ts)
- [ ] T014 [P] API endpoint: PATCH /api/work-items/:id/status (backend/src/api/work-items.ts)
- [ ] T015 [P] Service: WorkItemService for DB operations (backend/src/services/WorkItemService.ts)
- [ ] T016 [P] Service: UserService for user management (backend/src/services/UserService.ts)
- [ ] T017 [P] Table component for work items (frontend/src/components/WorkItemTable.tsx)
- [ ] T018 [P] Filter/sort UI components (frontend/src/components/WorkItemFilters.tsx)
- [ ] T019 [P] Real-time update logic (frontend/src/services/realtime.ts)
- [ ] T020 [P] Error alert component (frontend/src/components/ErrorAlert.tsx)

## Phase 3.4: Integration
- [ ] T021 Connect backend to PostgreSQL and test DB connection (backend/src/services/DB.ts)
- [ ] T022 Integrate frontend with backend API (frontend/src/services/api.ts)
- [ ] T023 Implement pagination logic for work items (frontend/src/components/WorkItemTable.tsx)

## Phase 3.5: Polish
- [ ] T024 [P] Unit tests for all backend models and services (backend/tests/unit/)
- [ ] T025 [P] Unit tests for all frontend components (frontend/tests/unit/)
- [ ] T026 [P] Performance test: Table operations <200ms p95 (frontend/tests/perf/table-perf.test.ts)
- [ ] T027 [P] Documentation: Setup, usage, and security best practices (specs/001-the-application-should/quickstart.md)

## Parallel Execution Example
T004, T005, T006, T007, T008, T009, T010, T011, T012, T013, T014, T015, T016, T017, T018, T019, T020, T024, T025, T026, T027 can be run in parallel if dependencies are met.

## Dependency Notes
- Setup (T001-T005) must be completed before tests and implementation.
- All integration and core tasks depend on setup and passing tests.
- Polish tasks can be run in parallel after core and integration are complete.