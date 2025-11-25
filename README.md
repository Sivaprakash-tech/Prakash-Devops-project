# Prakash DevOps Project (Node + Docker + Kubernetes + Monitoring + CI/CD)

This is a complete DevOps project with:

CI/CD (GitHub Actions)

Docker Build & Push

Kubernetes Deployment

Monitoring using Prometheus + Grafana

Automation steps

Simple Node.js application

# Tech Stack
| Area               | Tools                |
| ------------------ | -------------------- |
| CI/CD              | GitHub Actions       |
| Containers         | Docker               |
| Container Registry | Docker Hub           |
| Kubernetes         | MicroK8s on Azure VM |
| Monitoring         | Prometheus + Grafana |
| App                | Node.js              |

# CI/CD Pipeline
The workflow does the following:

✔️ Checks out code
✔️ Builds Docker image
✔️ Pushes image to Docker Hub
✔️ Deploys to Kubernetes manually

Workflow file: .github/workflows/ci-cd.yml

## Docker setup
1. `docker build -t prakashdevops/node:latest .`
2. `docker run -p 3000:3000 prakashdevops/node:latest`

# Kubernetes Deployment (Manual on VM)
sudo snap install microk8s --classic
sudo usermod -a -G microk8s $USER
newgrp microk8s
microk8s enable dns storage
microk8s enable ingress
microk8s enable dashboard
# Manifests
microk8s kubectl apply -f k8s/deployment.yaml
microk8s kubectl apply -f k8s/service.yaml
# Monitoring 

Enable monitoring:

microk8s enable prometheus

Acess Grafana:

microk8s kubectl port-forward svc/grafana 3000:3000 -n monitoring

Login:

Username: admin

Password: prom-operator

# 🌐 Project Link

👉 https://github.com/Sivaprakash-tech/Prakash-Devops-project
