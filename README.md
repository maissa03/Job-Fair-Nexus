# Job Fair Nexus

A career exploration tool for students preparing for a job fair. Students enter their field of study, a hobby, a skill and a career goal. The application suggests up to five roles and three employers from the event catalogue.

## How a recommendation works

1. The Next.js form submits the profile to the Django REST API.
2. Django validates the four fields and stores the profile. A separate request sends the answers and a curated employer list to Gemini.
3. The API parses the structured response, filters companies against the catalogue and returns the suggestions. React renders the results as text.

For example, a computing student who enjoys painting and knows Python can explore roles that combine programming with visual design. The suggestions are exploratory. They do not indicate current vacancies.

| Directory | Implementation |
| --- | --- |
| `frontend/` | Next.js, React and Tailwind CSS. The form lives in `src/components/AIThemedPage.jsx`. |
| `backend/` | Django REST Framework, profile storage and the Gemini integration in `api/views.py`. |

## Run locally

Use Python 3.11 or 3.12, Node.js 22 and npm. Commands below use Windows PowerShell, starting at the repository root. On macOS or Linux, use `python3`, `cp` and `./.venv/bin/python` in place of their Windows equivalents.

### API

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
Copy-Item .env.example .env
python -c "import secrets; print(secrets.token_urlsafe(64))"
```

Paste the generated value into `DJANGO_SECRET_KEY` in the local `.env`. For live recommendations, set `GEMINI_API_KEY` and `GEMINI_MODEL` to a key and a model ID available to your account that supports JSON output. Use the model ID without the `models/` prefix. Keep credentials on the server. Leave `POSTGRES_DB` empty for SQLite or configure the PostgreSQL fields for an existing database.

```powershell
.\.venv\Scripts\python manage.py migrate
.\.venv\Scripts\python manage.py test
.\.venv\Scripts\python manage.py runserver
```

### Web interface

In another terminal at the repository root, run the following commands.

```powershell
cd frontend
Copy-Item .env.example .env.local
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The public configuration contains only the backend URL. Use `npm run build` to verify the frontend.

## API

| Method | Path | Behavior |
| --- | --- | --- |
| GET | `/api/hello/` | Connectivity check |
| POST | `/api/user-profile/` | Store a validated profile |
| POST | `/api/insights/` | Generate suggestions. Returns HTTP 503 if Gemini is unconfigured. |

Both POST routes accept this JSON body.

```json
{"study":"Computing","hobby":"Painting","skill":"Python","job":"Software engineer"}
```

The tests mock the external service and verify validation, storage, missing credentials and catalogue filtering.

## Privacy and scope

Use synthetic inputs for demonstrations. A profile can remain in the database even if generation fails. Before exposing this prototype publicly, add access controls, rate limits, consent and retention policies. Review catalogue entries with the event organizer before using them at a live event.
