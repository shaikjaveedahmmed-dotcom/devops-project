# GISFY Full-Stack DevOps Starter

A simple Employee Directory application for the Azure + Docker + AKS + GitHub Actions project.

## Components
- `frontend/`: React + Vite UI served by Nginx
- `backend/`: Node.js + Express API
- PostgreSQL database
- `docker-compose.yml`: local development
- `k8s/`: Kubernetes manifests (starter templates)

## Run locally with Docker Compose
1. Install Docker Engine and Docker Compose plugin.
2. From this folder run:
   ```bash
   docker compose up --build
   ```
3. Open http://localhost:8080

The frontend calls `/api/employees` through the Nginx reverse proxy.
The API listens on port 3000 inside its container.

## Important
This is a learning starter, not a production-hardened deployment. Before public deployment:
- replace all example passwords and use Kubernetes Secrets or Azure Key Vault;
- use managed PostgreSQL or carefully configure durable storage and backups;
- configure TLS, ingress, resource requests/limits, network policies and monitoring.
