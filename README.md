# Prakash DevOps Project (Node + Docker + Kubernetes + Monitoring + CI/CD)

This is a complete DevOps project with:
- Node.js app
- Docker containerization
- Kubernetes deployment
- Prometheus + Grafana monitoring
- GitHub Actions CI/CD pipeline

## How to Use
1. `docker build -t prakashdevops/node:latest .`
2. `docker run -p 3000:3000 prakashdevops/node:latest`
3. Kubernetes: `kubectl apply -f k8s/`
4. CI/CD requires GitHub secrets:
   - `DOCKER_USER`
   - `DOCKER_PASS`
