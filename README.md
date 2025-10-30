# Setup

Create your environment file from the example:

PowerShell (Windows):

```
Copy-Item -Path .env.example -Destination .env
```

Bash (macOS/Linux or Git Bash):

```
cp .env.example .env
```

Edit `.env` as needed, e.g.:

```
MONGO_URI=mongodb://localhost:27017
PORT=3000
```

Install dependencies and start the dev server:

```
npm install
npm run dev
```

## API Docs

- Swagger UI: http://localhost:3000/api-docs
- API base URL: http://localhost:3000/api/v1

### Endpoints

- POST `/accounts`
  - Body:
    ```json
    { "name": "Acme Corp", "scope": "account" }
    ```
  - 201 -> Account
  - 400 -> Zod validation errors

- PUT `/accounts/{id}`
  - Path param: `id` (Mongo ObjectId)
  - Body:
    ```json
    { "name": "Acme Updated", "scope": "prospect" }
    ```
  - 200 -> Updated Account
  - 400 -> Zod validation errors
  - 404 -> Not found

- GET `/accounts/stats`
  - 200 ->
    ```json
    { "accounts": 0, "prospects": 0, "children": 0 }
    ```

### Validation rules
- `scope` must be one of: `account`, `prospect`, `child`.
- Create: cannot include `updatedAt` in payload; server sets `createdAt` and `updatedAt`.
- Update: cannot include `createdAt` in payload; server updates `updatedAt`.
