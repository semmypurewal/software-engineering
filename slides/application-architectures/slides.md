---
title: "Application Architectures"

revealOptions:
  transition: 'fade'
  center: false
---
## Important Dates

- **Today, April 24**: Application Architectures/Evaluations
- **Tues, April 29**: Project 3 Due, Scalability, Review
- **Tues, May 7**: Final Exam (8AM)
---
## Application Architectures
---
## REST
- REpresentational Sate Transfer
- Application model based on the design of the web
- Reaction to SOAP and other "heavy" application protocols
---
## REST
- Primary Constraints
  - Client/Server
  - Stateless
  - Cache
  - Uniform Interface
  - (Potentially) Layered
---
## REST (popular interpretation)
- Use urls to represent resources

```
https://dvds.unca.app/film/100
```
---
## REST (popular interpretation)
| Verb   | Action | Url |
|--------|--------|-----|
| POST   | Create | `https://dvds.unca.app/film`     |
| GET    | Read   | `https://dvds.unca.app/film/100` |
| PATCH  | Update | `https://dvds.unca.app/film/100` |
| PUT    | Replace| `https://dvds.unca.app/film/100` |
| DELETE | Delete | `https://dvds.unca.app/film/100` |
---
## REST (HATEOAS)
- This is level 2 of the "Richardon Maturity Model"
- Level 3 requires hypermedia controls
- Responses include urls for all actions on that resource
- HATEOAS - terrible acronym
---
## REST (HATEOAS)
```
$ curl https://dvds.unca.app/film/100
<html>
 <head>...</head>
 <body>
  <a href="/film/100/rent">Rent</a> <!-- post -->
  <a href="/film/100/return">Return</a> <!-- post -->
  <a href="/film/100/updateQuantity</a> <!-- patch -->
  <a href="/film/100/delete">Delete</a> <!-- delete -->
 <body>
</html>
```
---
## REST (HATEOAS)
- REST Level 3 never took off because of poor support in HTML
- HTMX/Hyperview aims to fix that
- [Hypermedia Systems](https://hypermedia.systems/)
---
## REST (HATEOAS)
- Can be used in JSON-type APIs (though technically not hypertext)

```
$ curl -X POST localhost:8000/playback/init
{
  "license":"localhost:8000/license?playbackContext=123",
}
$ curl response["license"] # not valid, but you get it
{
  "start":"localhost:8000/start?playbackContext=123&licenseId=5",
  "stop":"localhost:8000/stop?playbackContext=123&licenseId=5",
  "heartbeat":"localhost:8000/heartbeat?playbackContext=123&licenseId=5",
}
```
---
## Fast API and REST
```python
async def get_film_by_id():
    async with AsyncSession(engine) as session:
        film = await session.execute(
          select(Film).where(Film.film_id == id)
        )
        return film.first()
```

---
## Fast API and REST

Get a film
```python
@app.get("/film/{id}")
async def film(id: int):
    film = await get_film_by_id(id)
    if film:
        return {
            "title": film.title,
            "description": film.description
        }
    else:
        raise HTTPException(
          status_code=404, detail="film not found"
        )
```

---
## Fast API and REST

Delete a film
```
@app.delete("/film/{id}")
async def film(id: int):
    film = await get_film_by_id(id)
    if film:
        await session.delete(film)
        await session.commit()
        return {"ok": True}
    else:
        raise HTTPException(
          status_code=404, detail="film not found"
        )
```
---
## Fast API and REST
- Sinatra (Ruby, Sync)
- Flask (Python, Sync)
- Slim (PHP, Sync)
- Fast API (Python, Async)
- Restify (Node.js, Async)
- Express (Node.js, Async)
---
## Model-View-Controller
<img src="./model-view-controller-light-blue.png" alt="drawing" width="700"/>

---
## Model-View-Controller
Roughly speaking, in our architecture:
- Model - SQLAlchemy
- View - HTML/CSS/JavaScript
- Controller - Fast API Route

---
## Model-View-Controller
- Commonly, MVC implies server-side rendering
- The view renders a template with data, instead of fetching it from an API

---
## Model-View-Controller
Mako Templates
```html
<html lang="en">
<head>...</head>
<body>
    <h1>List of Films</h1>
    <ul>
        % for film in films:
            <li><p>${film.title}:${film.description}</p></li>
        % endfor
    </ul>
</body>
</html>
```

---
## Model-View-Controller
```python
@app.get("/", response_class=HTMLResponse)
async def get_films():
    # Get All Films via SQLAlchemy
    films = get_all_films_from_model()

    # Load the Mako template
    template = Template(filename="film_template.mako")

    # Render the template with films data
    rendered_template = template.render(films=films)

    # Return the HTML content
    return rendered_template
```
---
## Model-View-Controller
Frameworks that support MVC:
- Django (Python)
- Rails (Ruby)
- Laravel (PHP)

---
## Single Page Applications
- Server returns a UI bundle
- All routing happens on the client
- Client fetches data via API calls

---
## Single Page Applications
Frameworks that support SPAs:
- React + React Router
- Vue.js
- Next.js (also supports SSR and API development)