# URL Shortener

A simple URL shortener REST API built with NestJS and SQLite.

## Tech Stack

- **NestJS** — Node.js framework
- **TypeORM** — ORM for database interaction
- **SQLite** — lightweight local database
- **nanoid** — short code generation
- **class-validator** — DTO validation

## Getting Started

### Prerequisites

- Node.js v18+
- npm

### Installation

```bash
npm install
```

### Running the app

```bash
# development
npm run start:dev

# production
npm run build
npm run start:prod
```

Server runs on `http://localhost:3000` by default.

## API Endpoints

### Shorten a URL

**POST** `/shorten`

Request body:
```json
{
  "longUrl": "https://www.google.com"
}
```

Response:
```
http://localhost:3000/abc123xyz
```

---

### Redirect to original URL

**GET** `/:code`

Redirects to the original long URL associated with the given short code.

Example:
```
GET http://localhost:3000/abc123xyz
→ 302 redirect to https://www.google.com
```

## Project Structure

```
src/
├── url/
│   ├── dtos/
│   │   └── url.dto.ts       # request validation
│   ├── url.controller.ts    # route handlers
│   ├── url.entity.ts        # database entity
│   ├── url.module.ts        # module definition
│   └── url.service.ts       # business logic
├── app.module.ts            # root module
└── main.ts                  # entry point
```

## Notes

- Duplicate long URLs are handled — submitting the same URL twice returns the existing short URL
- `db.sqlite` is excluded from version control via `.gitignore`