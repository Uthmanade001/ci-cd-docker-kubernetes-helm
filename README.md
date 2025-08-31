# CI/CD with Docker + Kubernetes + Helm

This repository is a hands‑on project to practice building a complete CI/CD pipeline using Docker, Kubernetes, and Helm. The goal is to dockerize a multi‑service application, deploy it to Kubernetes via Helm charts, and automate the build/test/deploy process using GitHub Actions.

## 📦 What’s Included

- **Multi‑service app skeleton** – Separate `frontend` and `backend` directories with placeholder code.
- **Docker setup** – A `Dockerfile` for each service (simple examples provided).
- **Helm chart** – A basic Helm chart under `helm/myapp` to deploy the services to a Kubernetes cluster.
- **GitHub Actions workflow** – A CI/CD workflow to build images, push to your container registry and deploy via Helm.
- **Optional monitoring** – A directory to add Prometheus/Grafana configs later.

## 🛠 Prerequisites

Before you begin, make sure you have these tools installed locally (or in your cloud environment):

- **Docker** – to build and run container images
- **Kubernetes** – either [Minikube](https://minikube.sigs.k8s.io/docs/start/) for local testing or an EKS cluster for AWS
- **Helm 3** – package manager for Kubernetes
- **GitHub account & GitHub Actions enabled** – for running the pipeline
- **AWS CLI** (optional) – if deploying to EKS and pushing images to ECR

## 📁 Repository Structure

| Path | Purpose |
|------|---------|
| `src/frontend/` | Placeholder directory for the frontend service code. |
| `src/backend/` | Placeholder directory for the backend service code. |
| `helm/myapp/Chart.yaml` | Defines the Helm chart metadata for deploying the app. |
| `helm/myapp/values.yaml` | Default configuration values for your deployment (image names, tags, service ports, etc.). |
| `helm/myapp/templates/` | Contains Kubernetes manifests used by Helm (Deployments, Services, Ingress, etc.). |
| `.github/workflows/ci-cd.yml` | GitHub Actions workflow to build, test and deploy your app. |
| `docs/` | Space for design documents, architecture diagrams and additional notes. |
| `monitoring/` | Placeholder for Prometheus/Grafana configuration files (optional extension). |

## 🚀 Getting Started

These high‑level steps walk you through using this skeleton project.

1. **Clone this repository** and navigate into it:

   ```bash
   git clone <your-github-repo-url>.git
   cd ci-cd-docker-kubernetes-helm
   ```

2. **Write your services** in `src/frontend` and `src/backend`. You can choose any language (Node.js examples are provided below).

3. **Create Dockerfiles** for each service. An example Node.js Dockerfile might look like:

   ```Dockerfile
   # Use an official Node runtime as a parent image
   FROM node:18-alpine

   # Set working directory
   WORKDIR /app

   # Copy package.json and package-lock.json
   COPY package*.json ./

   # Install dependencies
   RUN npm ci

   # Copy the rest of your application code
   COPY . .

   # Expose the port the app runs on
   EXPOSE 3000

   # Start the app
   CMD ["npm", "start"]
   ```

4. **Configure Helm chart**:
   - Edit `helm/myapp/values.yaml` to reference your Docker image repositories and tags.
   - Adjust the templates in `helm/myapp/templates/` to match your application structure (for example, separate Deployments for frontend and backend).

5. **Set up GitHub Actions**: The provided `ci-cd.yml` is a starting point that builds Docker images, pushes them to a registry (e.g., Amazon ECR, Docker Hub) and deploys with Helm. Be sure to update the registry path, credentials, cluster context and Helm release name.

6. **Run locally**: You can deploy to your local Minikube cluster using the Helm chart. First, build images locally, then run:

   ```bash
   # Build Docker images
   docker build -t local/frontend ./src/frontend
   docker build -t local/backend ./src/backend

   # Start Minikube and load the images
   minikube start
   minikube image load local/frontend local/backend

   # Install the chart (this will create a release named "myapp")
   helm install myapp helm/myapp      --set frontend.image.repository=local/frontend      --set backend.image.repository=local/backend
   ```

7. **Deploy to your cloud**: Commit and push to GitHub. The GitHub Actions workflow will build and deploy if configured correctly.

## 💡 Extending This Project

- **Add monitoring** with Prometheus and Grafana by deploying the Prometheus Operator and Grafana in `monitoring/`.
- **Implement Blue‑Green or Canary deployments** using Helm or ArgoCD for GitOps workflows.
- **Automate infrastructure** using Terraform to provision your cluster and other resources.
- **Add tests** (unit tests, integration tests) and run them in the CI pipeline before building images.

## 🔗 References

- [Official Helm documentation](https://helm.sh/docs/)
- [Kubernetes basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

Happy building!
