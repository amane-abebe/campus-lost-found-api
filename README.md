# Campus Lost & Found API

## About the Project
A REST API for reporting, browsing and claiming lost and found items on a university campus.

## Features
Create, list, filter, view, update, claim and delete reports. An item can only be claimed once.

## Technologies Used
Node.js (22.9+), Express 5, ES Modules, in-memory arrays.

## Project Structure
- `src/server.js`: app setup and middleware order
- `src/routes`: endpoint mapping
- `src/controllers`: HTTP input and output
- `src/services`: item operations and claim rule
- `src/middleware`: logger, validation, demo guard, 404 and error handler
- `src/utils`: HttpError class

## Installation and How to Run
    npm install
    cp .env.example .env
    npm start
Set `DEMO_ROLE=admin` in `.env` and restart to allow deletion.

## API Endpoints
| Method | Path | Success |
|---|---|---|
| GET | /api/items?type=&status= | 200 |
| GET | /api/items/:id | 200 |
| POST | /api/items | 201 |
| PATCH | /api/items/:id | 200 |
| PATCH | /api/items/:id/claim | 200 |
| DELETE | /api/items/:id | 204 |

Sample POST body:

    {"name":"USB-C Charger","description":"White 65W","location":"Engineering Building","type":"found"}

## Validation and Business Rules
- name, description and location must be non-empty strings; type is `lost` or `found`.
- PATCH accepts name, description, location, type and category. `status`, `id` and `dateReported` are rejected (400).
- Unknown query parameters or values return 400. Unknown IDs return 404. Repeat claims return 409.

## Middleware and Request Lifecycle
requestLogger → express.json() → router (ID check → validation or demo guard → controller → service) → 404 fallback → error handler.

## Testing Evidence (success + failure cases)
![Filter 200](screenshots/1.png)
![Invalid filter 400](screenshots/2.png)
![Not found 404](screenshots/3.png)
![Create 201](screenshots/4.png)
![Empty name 400](screenshots/5.png)
![Claim 200](screenshots/6.png)
![Claim again 409](screenshots/7.png)
![Delete student 403](screenshots/8.png)
![Delete admin 204](screenshots/9.png)
| Request | Expected |
|---|---|
| GET /api/items?type=found&status=open | 200 |
| GET /api/items?type=stolen | 400 |
| GET /api/items/99 | 404 |
| GET /api/items/abc | 400 |
| POST /api/items (valid body) | 201 |
| POST /api/items `{"name":""}` | 400 |
| PATCH /api/items/1 `{"status":"claimed"}` | 400 |
| PATCH /api/items/1/claim | 200 |
| PATCH /api/items/1/claim (again) | 409 |
| DELETE /api/items/2 (student) | 403 |
| DELETE /api/items/2 (admin) | 204 |

## Known Limitations (in-memory storage, demo guard)
Data resets on restart. The demo guard is not real authentication.

## Author
AMANUEL ABEBE
