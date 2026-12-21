# Expense Tracker API

A backend for tracking expenses and splitting bills with friends.
I'm building it step by step to learn how backends work, starting with
Node's built-in `http` module before moving to Express.

**Status:** in progress (Phase 1)

## Run it

Requires Node.js (built with v24).

```bash
npm run dev
```

The server runs at http://localhost:3000

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | Check that the server is running |
| GET | `/expenses` | List all expenses |

## Roadmap

- [ ] HTTP, routing and JSON
- [ ] Validation, middleware and error handling
- [ ] Layered structure (handler, service, repository)
- [ ] PostgreSQL
- [ ] Authentication and authorization
- [ ] Groups and bill splitting
- [ ] Pagination and filtering
- [ ] Caching, background jobs and search
- [ ] Testing and deployment

## Notes

My learning notes are in the [Notes](./Notes) folder.