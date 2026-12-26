# MailPilot

![MailPilot AI email automation](public/opengraph-image.png)

MailPilot is an AI-assisted email workspace. Sign in with Google, connect a Gmail account, upload reference documents, generate a personalized email draft with Gemini, review it, and approve it for sending through Gmail.

## Features

- **Google sign-in** with Auth.js and a Prisma-backed PostgreSQL session.
- **Separate Gmail connection** using Google OAuth and the Gmail send scope.
- **Document library** scoped to the signed-in user, with Cloudinary storage and upload, list, and delete operations.
- **PDF retrieval for email context:** PDF text is extracted, split into chunks, embedded with Gemini, and stored in PostgreSQL with pgvector. Relevant chunks can be retrieved when generating a draft.
- **AI email drafting** through a LangGraph workflow with structured Gemini output and draft review.
- **Human approval and Gmail sending** through the workspace workflow.
- Landing, login, privacy, and terms pages.

**Document support:** PDF, DOC, and DOCX uploads are accepted up to 10 MB. PDF files are processed and indexed for retrieval. DOC and DOCX files are stored, but text extraction and indexing are currently supported for PDFs only.

## Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS 4 and Motion
- Auth.js with Google OAuth
- PostgreSQL, Prisma 7, and pgvector
- Cloudinary for uploaded documents
- Google APIs for Gmail OAuth and sending
- Gemini through LangChain and LangGraph

## Requirements

- Node.js and npm
- PostgreSQL with the `vector` extension available
- Google OAuth credentials
- Cloudinary account credentials
- Gemini API key

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env` in the project root. Keep this file private and do not commit credentials.

   ```dotenv
   # PostgreSQL runtime and Prisma CLI connections
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"
   DIRECT_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"

   # Auth.js Google sign-in
   AUTH_SECRET="generate-a-long-random-secret"
   AUTH_GOOGLE_ID="your-google-oauth-client-id"
   AUTH_GOOGLE_SECRET="your-google-oauth-client-secret"

   # Gmail connection callback and token encryption
   GOOGLE_REDIRECT_URI="http://localhost:3000/api/auth/google/callback"
   TOKEN_ENCRYPTION_KEY="64-hex-characters-for-a-32-byte-key"

   # Gemini and Cloudinary
   GEMINI_API_KEY="your-gemini-api-key"
   CLOUDINARY_CLOUD_NAME="your-cloud-name"
   CLOUDINARY_API_KEY="your-cloudinary-api-key"
   CLOUDINARY_API_SECRET="your-cloudinary-api-secret"
   ```

   Use a Google OAuth client configured for the Auth.js sign-in callback and the Gmail connection callback at `http://localhost:3000/api/auth/google/callback`. Enable the Gmail send scope for the Gmail connection flow. `TOKEN_ENCRYPTION_KEY` must be 32 random bytes encoded as 64 hexadecimal characters.

3. Apply database migrations and generate Prisma Client:

   ```bash
   npx prisma migrate deploy
   npx prisma generate
   ```

   Prisma CLI uses `DIRECT_URL`; the running app uses `DATABASE_URL`. The database must support the vector type used for document embeddings.

4. Start the development server:

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Deploy Prisma migrations, generate Prisma Client, and build the app |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Product landing page |
| `/login` | Google sign-in page |
| `/agent` | Authenticated workspace for Gmail status, documents, and email drafts |
| `/privacy` | Privacy information |
| `/terms` | Terms of service |
| `/api/documents` | List the signed-in user's documents |
| `/api/documents/upload` | Upload a document; process and index PDFs |
| `/api/documents/[documentId]` | Delete a document owned by the signed-in user |
| `/api/documents/[documentId]/extract` | PDF text extraction endpoint |
| `/api/documents/search` | Search indexed document content |
| `/api/generate-email` | Start the authenticated email generation workflow |
| `/api/agent/approval` | Resume a workflow with an approval or rejection decision |
| `/api/google/connect` | Start Gmail OAuth connection |
| `/api/auth/google/callback` | Handle Gmail OAuth callback |

## Project structure

```text
src/
  app/
    (frontend)/       Landing, login, agent, privacy, and terms routes
    (backend)/api/    Auth, document, Gmail, and email workflow endpoints
  components/         Landing, layout, auth, and workspace UI
  lib/
    agents/           LangGraph email generation and approval workflow
    documents/        PDF processing, embeddings, storage, and retrieval
    google/           Gmail OAuth helpers and message creation
prisma/
  schema.prisma       PostgreSQL data models
  migrations/         Database migrations
public/
  opengraph-image.png Social preview graphic, also used above
```

## Security and behavior notes

- Document APIs check the authenticated user and scope document operations to that user.
- Gmail sending requires a connected Gmail account and user approval of the generated draft.
- Google OAuth settings and consent requirements may differ between local development and deployment. Set the deployed callback URLs in the Google Cloud project before publishing.
- Do not commit `.env` or expose OAuth, Cloudinary, database, or Gemini secrets.
