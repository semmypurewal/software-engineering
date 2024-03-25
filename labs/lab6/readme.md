# Lab 6 -- React

The goals with this lab are as follows:

1. Let's get more familiar with React
2. Let's create a front-end application from scratch with Vite

## Getting Started

For this project, we'll work entirely in this directory and create a
PR for the `software-engineering` repository, so make sure your forked
repo is up to date, or simply clone the `software-engineering`
repository directly.

First, you'll need Node.js installed on your computer (not via
docker). We completed that in class, but if you missed it,
instructions for that are in [Activity 2](../../activities/activity2).

## Bootstrap a Project

Let's start by creating a `package.json`. We learned how to do that in
[Activity 2](../../activities/activity2). Next, let's create basic
front-end files. Here is some really basic content to get you started.

Make this your `index.html`.

```html
<!doctype html>
<html>
  <head>
    <script defer type="module" src="main.js"></script>
    <link rel="stylesheet" href="styles.css" />
  </head>

  <body>
    <h1>Hello World</h1>
    <div id="app" />
  </body>
</html>
```

This can be the starting point for your `main.js` file.

```javascript
async function main() {
  console.log("hello world");
}

window.onload=main
```

I've included a pre-made `css` file for you that will work with the
React tutorial code we'll do later in this lab.

## Test Your files

Here's a tip. If you have Python 3 installed on your machine, you can
run a basic web-server to test out your code. First confirm you have
either `python` or `python3` installed.

```
$ python --version
```

If this fails, try `python3` instead.

```
$ python3 --version
```

Then you can run a web-server in the directory with the above files.

```
$ python3 -m http.server
Serving HTTP on :: port 8000 (http://[::]:8000/) ...
```

By default, this runs a server on port 8000, so if you open your
browser to [localhost:8000](http://localhost:8000) you should see your
`index.html`. You can open the Chrome Developer tools and look at the
Console tab to see the output of your JavaScript file.

Once you're happy with the basics, let's move on.

## Set up Vite

Vite is a flexible bundler with a lot of nice features. We'll start
with the most basic approach. First, use npm to install vite as a dev
dependency.

```
$ npm install vite --save-dev
```

Now look at your `package.json` file. How has it changed?

Once we have `vite` installed, we can set up a simple dev server
script in our `package.json`. Open up the file and in the `scripts`
section, add a `dev` script: (Note: don't forget to t

```
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "vite dev"
  },
```

Now you can run your script like this.

```
$ npm run dev
```

This will start the vite dev server. Fortunately, the default entry
point for vite is `index.html` so your code will be bundled and
delivered to your browser on the port specified in the output.

On the surface, this probably seems similar to what Python's
`http.server` module was doing above, but it's actually much
different. Edit your `main.js` file so it outputs another line of
code and save it.

```javascript
async function main() {
  console.log("hello world");
  console.log("let's test hot reload!");
}

window.onload=main
```

When you do that you should see that vite automatically reloads the
page in your browser! Similarly, change the `body` declaration in the
`styles.css` file by adding a color:

```css
body {
  font-family: sans-serif;
  margin: 20px;
  padding: 0;
  color: lightblue;
}
```

You'll notice the color of the text changing. Try also changing the background.

How does Vite achieve this? By default, it knows the main entry point
to your application is `index.html` and that file has references to
both `style.css` and `main.js` in it. So it can set up a file watcher
on those files, and when those files change, it runs some code.

On the browser, it doesn't load your code directly, it loads a
hot-reloading wrapper around your code which communicates with the dev
server. When changes are made in your file, they are pushed across the
network to your browser.

In production, we don't want this feature (since it slows everything
down). We'll learn how to do that as we're moving forward.

## Adding React

Let's add React and React-DOM as a dependency.

```
$ npm install react react-dom
```

How did your `package.json` file change?

Now we should be able to import both React and React-DOM into our
`main.js` file and boottrap a React app!

```javascript
import React from "react";
import { createRoot } from "react-dom/client";

async function main() {
  const rootElt = document.getElementById("app");
  const root = createRoot(rootElt);

  root.render(React.createElement("h1", null, "Hello From React!"));
}

window.onload=main
```

This code is simply createing a React root from the specified DOM
element. When you look at the browser, you should see to headers
now. Let's update our `index.html` to get rid of our original header.

```html
<!doctype html>
<html>
  <head>
    <script defer type="module" src="main.js"></script>
    <link rel="stylesheet" href="style.css" />
  </head>

  <body>
    <div id="app" />
  </body>
</html>
```

Now our entire body is rendered by React.

One thing that we've discussed is that React allows for JSX to be used
within JavaScript. This is a convenient way of representing a React
DOM in a similar way that HTML allows us to represent a typical
DOM. Unfortunately, the browser does not understand jsx files
directly.

On the other hand Vite knows how to process `jsx` files so they can be
rendered by the browser! To achieve this, let's save our `main.js`
file as `main.jsx` and update our `index.html` so it imports the `jsx`
file instead of the `js` file.

Now modify `main.jsx` so it looks like this.

```javascript
import React from "react";
import { createRoot } from "react-dom/client";

async function main() {
  const rootElt = document.getElementById("app");
  const root = createRoot(rootElt);
  root.render(<h1>Hello From React!</h1>);
}

window.onload=main
```

Now we can leverage JSX!

## React Tutorial

At this point, we have vite running with hot reloading, and some
boilerplate to get us started. Let's use this infrastructure to
complete the [React Tic-Tac-Toe
Tutorial](https://react.dev/learn/tutorial-tic-tac-toe).

Let's start by creating an `App.jsx` file that has the following code.

```javascript
import React from "react";

export default function Square() {
  return <button className="square">X</button>;
}
```

And let's modify `main.jsx` so it looks like this:

```javascript
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx"

async function main() {
  const rootElt = document.getElementById("app");
  const root = createRoot(rootElt);
  root.render(<App/>);
}

window.onload=main
```

From here, we can follow the rest of the React tutorial. Let's do that.

## Submission

Create a pull request against the `software-engineering` repository
with all of your code for the tutorial.