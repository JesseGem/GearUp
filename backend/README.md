# GearUp API

Spring Boot backend for the GearUp React Native app.

## Run

Install Maven, then start the API from this folder:

```powershell
mvn spring-boot:run
```

The API runs on `http://localhost:8080`.

## Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `PUT /api/auth/role`
- `POST /api/auth/logout`
- `GET /api/dashboard`

Authenticated requests use an `Authorization: Bearer <token>` header.

## Local mobile note

The frontend currently points at `http://localhost:8080/api` in `src/services/api.ts`. If you run the app on a physical device, change that URL to your computer's LAN address, such as `http://192.168.1.20:8080/api`.
