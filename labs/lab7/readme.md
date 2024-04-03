# Lab 7 -- React II: More cool stuff

The goals with this lab are as follows:

1. Continue practicing your React skills
1. Work with a component libraries -- we will be using Ant Design (`antd` node module) by Alibaba
1. Work with an external Rest API and the React `useEffects` hook
1. Publish a React website to GitHub pages (optional but recommended)

## Getting Started

For this lab, you will create a brand new repository called `spotify-project`. 

Like before, you will build your React app from scratch, including:
1. Creating a `package.json` at the root of your `spotify-project` directory.
    * Hint: `npm init`
2. Installing the following 4 packages: `react`, `react-dom`, `vite`, and `antd`.
    * Hint: `npm install`
3. Creating the following 4 base files: `index.html`, `styles.css`,  `main.jsx`, and `App.jsx`

## Set up your files
Please add the following starter code to your files:

### index.html
Paste the following code in `index.html`:
```html
<!doctype html>
<html>
  <head>
    <title>Spotify Practice</title>
    <link rel="stylesheet" href="styles.css" />
    <!-- link to React module -->
    <script type="module" src="./main.jsx" type="text/javascript" defer></script>
  </head>

  <body>
    <div id="app" />
  </body>
</html>
```

### styles.css
Paste the following code in `styles.css` (simple formatting to start you off):

```css
body {
    font-family: Arial, Helvetica, sans-serif;
    margin: 0;
}

header {
    border-bottom: solid 2px;
    height: 100px;
    display: flex;
    justify-content: center;
}

main {
    max-width: 1100px;
    margin: auto;
    padding: 30px;
}
```

### App.jsx
Paste the following code in `App.jsx` (sets up an HTML skeleton that you will later be enhancing):

```javascript
import React from "react";

export default function App() {
            
    return (
        <>
            <header>
                <h1>Spotify Demo</h1>
            </header>
            <main>
                <p>Hello React!</p>
            </main>
        </>
    );
}
```

### main.jsx
Paste the following code in `main.jsx` (imports your `App.jsx` component and renders it inside of `<div id="app" />`):

```javascript
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

function main() {
    const rootEl = document.getElementById("app");
    const root = createRoot(rootEl);
    root.render(<App />);
}

main();
```

### package.json
Configure your package.json file to use the vite bundler (recall that you already installed vite via npm) by making the following edits to your scripts entry:

```
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "vite dev"
  },
```


## Test Your files
Run your react app by issuing the following command via the command line:

```
$ npm run dev
```

You should see the following output:

```bash

  VITE v5.2.7  ready in 84 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help

```

If you configured everything correctly, when you navigate to [http://localhost:5173/](http://localhost:5173/) in your web browser, your react app should appear with the message "Hello React".

## Querying Spotify
For this React project, we will be working with Spotify's REST API. Ordinarily, to use their API, you would register for an API key with Spotify. However, to save time, Sarah has created a proxy server called [API Tutor](https://apitutor.org) that simplifies the API requests to Spotify (and a few other providers). The proxy server does two things:

1. Simplifies the data structure that is returned from Spotify 
2. Appends Sarah's Spotify API key in the header so that you don't have to register for an account.
    * Footnote: this isn't technically kosher, but it's only for educational purposes and I would never do this for a "real world" app.

The API endpoint that you will all be using is this one:

[https://www.apitutor.org/spotify/simple/v1/search?q=beyonce&type=album&limit=2](https://www.apitutor.org/spotify/simple/v1/search?q=beyonce&type=album&limit=2)

There are three query parameters that you can adjust:
* `q`: the search term
* `type`: the resource type. Valid options are `album`, `track`, or `artist`
* `limit`: how many results to return

Try playing around with these three parameters to see what happens.

## Warmup: Using the antd component library
Recall from lecture on Thursday, that you can use Ant Design components by importing them from the `antd` component library. Let's practice doing this.

### Make some antd images
In `App.jsx`, import the Image component from the `antd` library, and add some image tags inside of the `<main></main>` tag. Check out the documentation to figure out how to do this:

* [https://ant.design/components/image](https://ant.design/components/image)

If you want some dummy photos, you can use a random image generator like [https://picsum.photos](https://picsum.photos). In the samples below, the first number specifies the width of the photo you want and the second number specifies the height. To "trick" your browser to make more than one image request (versus caching the same image and using it over and over again), append a unique query parameter at the end of each url (could be anything).

* https://picsum.photos/400/400?id=1
* https://picsum.photos/300/300?foo=bar

### Make a carousel
Using the antd `Carousel` component, see if you can make a carousel of Beyonce albums. Here is a list of JSON objects representing 5 of Beyonce's albums:

```json
[
   {
      "id": "6BzxX6zkDsYKFJ04ziU5xQ",
      "name": "COWBOY CARTER",
      "image_url": "https://i.scdn.co/image/ab67616d0000b2731572698fff8a1db257a53599",
      "spotify_url": "https://open.spotify.com/album/6BzxX6zkDsYKFJ04ziU5xQ"
   },
   {
      "id": "2UJwKSBUz6rtW4QLK74kQu",
      "name": "BEYONCÉ [Platinum Edition]",
      "image_url": "https://i.scdn.co/image/ab67616d0000b2730d1d6e9325275f104f8e33f3",
      "spotify_url": "https://open.spotify.com/album/2UJwKSBUz6rtW4QLK74kQu"
   },
   {
      "id": "6PeoltoiWQWCyWA0JBHVGN",
      "name": "16 CARRIAGES",
      "image_url": "https://i.scdn.co/image/ab67616d0000b273f5220893852002a2a3078bab",
      "spotify_url": "https://open.spotify.com/album/6PeoltoiWQWCyWA0JBHVGN"
   },
   {
      "id": "6oxVabMIqCMJRYN1GqR3Vf",
      "name": "Dangerously In Love",
      "image_url": "https://i.scdn.co/image/ab67616d0000b27345680a4a57c97894490a01c1",
      "spotify_url": "https://open.spotify.com/album/6oxVabMIqCMJRYN1GqR3Vf"
   },
   {
      "id": "2m1enA3YrMLVvR3q0MqLpL",
      "name": "COWBOY CARTER",
      "image_url": "https://i.scdn.co/image/ab67616d0000b2734903a9678d5664b9cd9a3fd8",
      "spotify_url": "https://open.spotify.com/album/2m1enA3YrMLVvR3q0MqLpL"
   }
]
```

See if you can figure out how to use JavaScript's built-in `Array.map()` function to programmatically generate each slide of the carousel. Try asking ChatGPT something like 

> "How do I create JSX components from a list of objects in React?"


#### Solution
Inside the App() function, try this:

```javascript

    ...
    const carouselStyles = {
        "width": "640px", 
        "border": "solid 1px #000", 
        "margin": "auto"
    };
    const albums = [
        {
           "id": "6BzxX6zkDsYKFJ04ziU5xQ",
           "name": "COWBOY CARTER",
           "image_url": "https://i.scdn.co/image/ab67616d0000b2731572698fff8a1db257a53599",
           "spotify_url": "https://open.spotify.com/album/6BzxX6zkDsYKFJ04ziU5xQ"
        },
        {
           "id": "2UJwKSBUz6rtW4QLK74kQu",
           "name": "BEYONCÉ [Platinum Edition]",
           "image_url": "https://i.scdn.co/image/ab67616d0000b2730d1d6e9325275f104f8e33f3",
           "spotify_url": "https://open.spotify.com/album/2UJwKSBUz6rtW4QLK74kQu"
        },
        {
           "id": "6PeoltoiWQWCyWA0JBHVGN",
           "name": "16 CARRIAGES",
           "image_url": "https://i.scdn.co/image/ab67616d0000b273f5220893852002a2a3078bab",
           "spotify_url": "https://open.spotify.com/album/6PeoltoiWQWCyWA0JBHVGN"
        },
        {
           "id": "6oxVabMIqCMJRYN1GqR3Vf",
           "name": "Dangerously In Love",
           "image_url": "https://i.scdn.co/image/ab67616d0000b27345680a4a57c97894490a01c1",
           "spotify_url": "https://open.spotify.com/album/6oxVabMIqCMJRYN1GqR3Vf"
        },
        {
           "id": "2m1enA3YrMLVvR3q0MqLpL",
           "name": "COWBOY CARTER",
           "image_url": "https://i.scdn.co/image/ab67616d0000b2734903a9678d5664b9cd9a3fd8",
           "spotify_url": "https://open.spotify.com/album/2m1enA3YrMLVvR3q0MqLpL"
        }
     ];

    return (
        <div style={carouselStyles}>
            <Carousel dotPosition="top">
                {albums.map(album => {
                    return (
                        <div>
                            <img src={album.image_url} />
                            <h3>{album.name}</h3>
                        </div>
                    )
                })}
            </Carousel>
        </div>
    );
```

Please pay careful attention to how the map function works.


## Your Task: Make an album search form
TODO
    
