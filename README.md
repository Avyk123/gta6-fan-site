# Grand Theft Auto VI Fan Showcase

Static Vite website served by nginx in a production container.

## Local development

```sh
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```sh
npm run build
npm run preview
```

## Docker

```sh
docker build -t gta6-fan-site .
docker run --rm -p 8080:80 gta6-fan-site
```

Open `http://localhost:8080`.

## Deploy on SnapDeploy

1. Push this project to GitHub.
2. Sign in to SnapDeploy.
3. Open **Containers** and choose **Deploy from GitHub** or **Source**.
4. Select this repository and branch.
5. Confirm Docker deployment.
6. Set the container port to `80`.
7. Deploy and use the generated public URL.
