# Lab 1 FAQ

## I'm having trouble running any commands (ssh-keygen, docker, etc) in Windows 10!

You may not have completed the full installation for WSL. After
running the install script, the first time you run WSL it should fully
install your Ubuntu system. If it didn't, I think you can issue this
command to resolve the issue:

```
$ wsl --install -d Ubuntu
```

This will complete your WSL installation by installing Ubuntu.

## I can't run `docker` commands in Windows 10!

Assuming you have WSL2 and Docker Desktop installed correctly, the
solution is to create a symlink to the docker cli tools.

First, to confirm that this is indeed the problem, try running this
command:

```
$ /mnt/wsl/docker-desktop/cli-tools/usr/bin/docker --help
```

If you see output from docker, then you'll know that everything is set
up correctly, but that the docker command isn't in your path. Instead
of adding it to your path directly, we'll add a symlink to a directory
that is already in your path.

```
$ sudo ln -s /mnt/wsl/docker-desktop/cli-tools/usr/bin/docker /usr/bin/docker
```

This will create a symlink to the docker command and you should be
good to go by just running:

```
$ docker --help
```

## I'm seeing permission errors when running `docker compose up`.

This is an issue with the `.env` file. Sarah and I think we understand
the issue and are going to try to get to a workaround for lab 2. I am
planning to remove that section for the lab until we figure out the
workaround. If you've already set things up, then you can manually fix
it as follows:

1. Remove the `.env` file.

```
~/software-engineering/labs/lab1 $ rm .env
```

2. Edit the `compose.yaml` file to remove all references to the `env`
file and the `user`. Specifically, change:

```yaml
services:
  server:
    build:
      context: .
    ports:
      - "8000:8000"
    volumes:
      - ./src:/app
    depends_on:
      ui:
        condition: service_healthy
    env_file: ".env"
    entrypoint: poetry run uvicorn server:app --host 0.0.0.0 --reload

  ui:
    image: node:lts
    user: "${UID}:${GID}"
    ports:
      - "1234:1234"
    volumes:
      - ./src/ui:/app
    working_dir: /app
    healthcheck:
      test: "ls dist"
      timeout: 30s
      interval: 10s
    env_file: ".env"
    entrypoint: npm run watch
```

to look like this (there are three lines removed):

```yaml
services:
  server:
    build:
      context: .
    ports:
      - "8000:8000"
    volumes:
      - ./src:/app
    depends_on:
      ui:
        condition: service_healthy
    entrypoint: poetry run uvicorn server:app --host 0.0.0.0 --reload

  ui:
    image: node:lts
    ports:
      - "1234:1234"
    volumes:
      - ./src/ui:/app
    working_dir: /app
    healthcheck:
      test: "ls dist"
      timeout: 30s
      interval: 10s
    entrypoint: npm run watch
```

Now make sure you kill your currently running containers:

```
$ ~/software-engineering/labs/lab1 $ docker compose down
```

Then restart:

```
$ ~/software-engineering/labs/lab1 $ docker compose up
```