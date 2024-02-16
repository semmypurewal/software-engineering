---
title: "Dependency Management"

revealOptions:
  transition: 'fade'
  center: false
---
## Quiz

We have two guest speakers on Thursday from Google.

Come up with two questions for them, one should be technical and one
should be career-oriented.

---
### What do we mean by Dependency Management?

---
## What are some dependencies we are using this semester?

---
### What are the trade-offs associated with relying on dependencies?

---
## When should we use dependencies?

---
## Systems Dependency Management

* Manage programs for a single host/machine/desktop
* In the beginning, there was `apt`

```
$ apt search tmux
$ sudo apt install tmux
$ sudo apt remove tmux
```
---
## Why isn't this enough?

* software projects may rely on different versions
* different versions lead to different behaviors
* setting up a dev environment can be complex
* system-level packages can be old

---
## Version Managers

* For awhile, tools like `nvm` and `rvm` were popular
* Docker made these obsolete
---
## JavaScript Dependency Management

* ex: `npm` is for front-end development (also `yarn`)

```
$ npm init
$ npm install react
$ npm install prettier --save-dev
```

* npm manages `package.json` and `package-lock.json`
* Everything is stored in the `node_modules` directory
* We don't check in our `node_modules` directory

---
## Python Dependency Management

* `pip` is used for system-level dependencies
* Virtual Envs (venvs) are separate environments
* Wrappers around `pip` and `venv` are now used
* We'll use `poetry` in this class
* poetry manages `pyproject.toml` and `poetry.lock` files

```
$ pip install poetry
$ poetry init
$ poetry search request
$ poetry add request
$ poetry install
$ poetry run [whatever]
```
---
## Common Features

Poetry and NPM provide: <!-- .element class="left" -->

* A Nice CLI
* Text-file dependency tracking (for version control)
* Reproducibility

---
## Docker

* A Dockerfile is a way to manage system & software dependencies
* It's not declarative

---

## Demos

----