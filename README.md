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
