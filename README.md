# ISO Manager

Self-hosted management system foundation for ISO 27001 and ISO 27701.

## Architecture

- Next.js web application
- PostgreSQL database
- Prisma ORM
- Docker / Docker Compose
- Designed for Portainer deployment on a Synology NAS

## First deployment

1. Copy `.env.example` to `.env` and replace every placeholder secret.
2. In Portainer, create a Stack from the repository using `compose.yml`.
3. Deploy the stack.
4. Open `http://NAS-IP:3080`.
5. Verify `http://NAS-IP:3080/api/health` returns a healthy response.

## Updating

Pull the latest repository revision in Portainer and redeploy the stack. Database data and uploaded application data use named Docker volumes and are not stored inside the application container.

## Security

Do not commit `.env` or real credentials. PostgreSQL is not published to the NAS host. Only the web application port is exposed.

## Status

Initial infrastructure baseline. ISO modules, RBAC, audit trail, document controls, risk register and privacy controls will be developed on this foundation.
