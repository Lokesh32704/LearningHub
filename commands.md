Docker Desktop:
Open Docker Desktop -> go to Settings -> Kubernetes -> turn on “Enable Kubernetes”.

Install Ansible and dependencies inside WSL Ubuntu:

Open Ubuntu (WSL):
wsl -d ubuntu

Run these commands:
source ~/ansible-env/bin/activate

(in normal command prompt)
Build Docker images for Kubernetes:
docker build -t learnhub-backend:latest ./backend
docker build -t learnhub-frontend:latest --build-arg VITE_BACKEND_URL=http://localhost:8080 ./frontend

Run the Ansible playbook (this applies the Kubernetes yaml files):
Ensure you are in the project root

ansible-playbook -i ansible/inventory ansible/deploy.yml

Check Kubernetes pod status:
kubectl get pods
kubectl get services

To access the project in browser:
Frontend: http://localhost:5173
Backend API: http://localhost:8080

To stop your Kubernetes deployment:
kubectl delete -f ./k8s


-----------------------------------------------------------------------------------

To start locally using docker:
docker compose up -d --build

To stop locally using docker:
docker compose down

-----------------------------------------------------------------------------------

To start kubernetes without ansible:

kubectl apply -f ./k8s

To stop kubernetes without ansible:

kubectl delete -f ./k8s

-----------------------------------------------------------------------------------

To run the backend locally without docker and kubernetes:

cd backend
mvn spring-boot:run

To run the frontend locally without docker and kubernetes:

cd frontend
npm install
npm run dev


-----------------------------------------------------------------------------------

To push docker images to docker hub using github actions:

1. Go to github repository Settings -> Secrets and variables -> Actions -> New repository secret
2. Add the following secrets:
   - DOCKER_USERNAME: lokesh0306
   - DOCKER_PASSWORD: Lokesh@0306


git push

after the action gets success, it will push the docker images to docker hub
https://hub.docker.com/u/lokesh0306