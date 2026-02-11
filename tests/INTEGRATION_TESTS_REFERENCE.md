# 📖 Integration Testing Reference Guide

This document serves as a permanent reference for the integration testing strategy, infrastructure, and troubleshooting lessons learned during the development of the News Blog project.

## 🎯 Purpose

Integration tests in this project use the **Payload Local API** to verify that collections, hooks, access controls, and relationships work correctly with the actual database, without the overhead of an HTTP server.

---

## 🧪 Test Suite Breakdown

### 1. Authors (`tests/int/authors.int.spec.ts`)

- **Focus**: Basic CRUD operations.
- **Key Tests**: Creating an author, reading by ID, updating bio data, and verifying deletion.

### 2. Categories (`tests/int/categories.int.spec.ts`)

- **Focus**: Validation and constraints.
- **Key Tests**: Unique slug constraint (ensuring duplicate slugs trigger a `ValidationError`).

### 3. Posts (`tests/int/posts.int.spec.ts`)

- **Focus**: Complex relationships and data integrity.
- **Key Tests**: Creating a post that links to existing `Author`, `Category`, and `Media` records.
- **Pro Tip**: Use `depth: 0` in queries/mutations when you only need to verify relationship IDs.

### 4. Media (`tests/int/media.int.spec.ts`)

- **Focus**: File handling.
- **Key Tests**: Simulating image uploads using Node Buffers.
- **Requirement**: Must provide a valid image buffer (e.g., minimal PNG) to satisfy `sharp` processing.

### 5. Authentication (`tests/int/auth.int.spec.ts`)

- **Focus**: Security and Identity.
- **Key Tests**: Admin user registration and successful login (JWT generation).

---

## 💡 Lessons Learned & Troubleshooting

### 1. SQLite Database Locking (`SQLITE_BUSY`)

- **Issue**: Parallel execution in Vitest caused multiple test files to attempt database writes simultaneously, leading to "database is locked" errors.
- **Solution**:
  - Set `fileParallelism: false` in `vitest.config.mts`.
  - Use `poolOptions.forks.singleFork: true` to ensure sequential execution.
  - In `vitest.setup.ts`, use a dynamic database name (e.g., `test-${random}.db`) to avoid collisions between test runs.

### 2. Environment Mismatch (`jsdom` vs `node`)

- **Issue**: The default `jsdom` environment lacks certain Node.js primitives required by the `jose` library (used by Payload for JWT signing), causing `Uint8Array` type errors.
- **Solution**: Switch the test environment to `node` in `vitest.config.mts` for all integration tests.

### 3. Missing Polyfills

- **Issue**: Some libraries expect `TextEncoder` or `TextDecoder` to be available globally.
- **Solution**: Added polyfills in `vitest.setup.ts` using the built-in `util` module.

### 4. Media File Mocking

- **Issue**: Simply passing a string buffer to a Media collection with `upload: true` causes failures because Payload/Sharp attempts to parse the image metadata.
- **Solution**: Use a base64-encoded minimal 1x1 PNG pixel buffer.

---

## 🚀 Best Practices for Future Tests

1. **Isolation**: Always use `getPayload({ config: payloadConfig })` in `beforeAll`.
2. **Type Safety**: Avoid `any` in catch blocks. Use type assertions like `err as { name: string }`.
3. **Relationships**: When asserting on relationship fields, remember that Payload may return the full object if `depth` is not `0`.
4. **Cleanup**: The current setup uses dynamic `.db` files. For long-term CI, ensure these are cleaned up or use an in-memory SQLite configuration if supported.

---

## 🛠 Configuration Reference

- **Config**: [vitest.config.mts](file:///c:/Users/User/Downloads/Antigravity/News_blog/vitest.config.mts)
- **Setup**: [vitest.setup.ts](file:///c:/Users/User/Downloads/Antigravity/News_blog/vitest.setup.ts)
- **Execution**: `npm run test:int`
