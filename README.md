# Abdellah Tahiri — Personal portfolio

## Docker (PowerShell)
Open PowerShell inside this folder, then:

```powershell
docker build -t hello-tp .
docker run -d -p 5000:5000 --name hello hello-tp
```

Open http://localhost:5000. If a container called `hello` already exists, use a different name (and port if necessary) or remove the old container only if you no longer need it.

## Publish

```powershell
docker login
docker tag hello-tp YOUR_USERNAME/hello-tp:latest
docker push YOUR_USERNAME/hello-tp:latest
```

## Customize
Edit `templates/index.html` for the text, `static/style.css` for design, and `static/script.js` for interactions. Rebuild the image after changes and recreate the container.

For offline installation, use the teacher's packages folder with compatible Linux Python 3.11 wheels and update the Dockerfile to copy it and install Flask using --no-index --find-links=packages. The base image must already be available locally.

This is a starter portfolio. Review the project descriptions and add your own contact details before publishing publicly. No personal email, phone number, CV or unverified project links have been included.
