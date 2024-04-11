# Lab 8 -- AsyncIO

## Setting Things Up

Let's start with some code that's similar to what we did in [lab
4](../lab4). Take a look at [crawler.py](./crawler.py).

We'll need to start up a python docker container, install poetry,
install the dependencies defined in pyproject.toml and then run
it. Refer to [Lab 4](../lab4) if you don't remember how to do it.

When you successfully run the program, you'll see a lot of output, but
the most important is the last line. It should look something like
this.

```
crawlSync took 26.706 seconds to complete.
```

Our goal is to do this asynchrounously to reduce the amount of time it
takes it to run. We'll complete a couple tasks before this to get the
hang of the code.

As usual, let's keep a running `answers.md` file with your answers to
the questions.

## Let Sarah Know About HTTP Links

HTTP is essentially deprectated on the web in favor of HTTPS. In
general, we shouldn't be linking to non-HTTPS addresses. When running
the crawler code, you'll see a lot of lines that look something like
this:

```
WARNING: found non-encrypted link http://catalog.unca.edu/
```

We want to give Sarah a list of these links so she can correct
them. It's not enough to know the link itself, though. To make her job
easier, let's give here a list with the page, and then the associated
http links found on the page. Modify the code to produce the list. For
example, it might look something like this:

```
https://new.cs.unca.edu
  http://www.ashevillechamber.org/economic-development
  http://catalog.unca.edu/

https://new.unca.edu/student-life/
  http://catalog.unca.edu/
```

Write a new function that generates this list programatically and call
it. Put the output in the `answers.md` file.

## Adding Parent

Each `UrlToCrawl` object has a "url" and a "depth" associated with
it. Let's create another property, called "parent." This will track
the "parent" link, or how we got to the current link.

Add this property to the class, and populate it via the
constructor. Then modify the code so that value is tracked and
returned as part of the `__str__` method.

## Getting Ready for Async

We'll need to import a new dependency to do asynchronous HTTPS
requests. We'll use the `aiohttp` library. Go ahead and install that
via poetry and then add it to your imports at the top. (You've created
a `check` script and are running it after each change to confirm your
imports are sorted, right?)

Here's a basic function to get you started. In your `Crawler` class,
we'll add a function called `_fetchAsync`.

```python
    async def _fetchAsync(self, url):
        async with aiohttp.ClientSession() as session:
            async with session.get(url) as resp:
                return await resp.text()
```

This will allow you to do a non-blocking HTTPS request. Go ahead and
test it out with some sample code in your `main` function. Maybe
something like this.

```python
    result = await Crawler("https://new.cs.unca.edu")._fetchAsync(
        "https://new.cs.unca.edu"
    )
    print(result)
```

Make sure this is working correctly.


## Visiting in Batches

Now we want to create a new function called `visitAsync` that is the
same as `visitSync` but fires off requests in parallel. It should work
roughly like this.


```python
    results = await Crawler("https://new.cs.unca.edu").visitAsync(
        ["https://new.cs.unca.edu", "https://www.example.com"]
    )

    print([str(url_to_crawl) for url_to_crawl in results])
```

This should print out the full UrlToCrawl objects that are returned by
the method.

Like the synchronous version, this should check to see if the url has
already been visited, and only visit the url if it has not. Similarly,
it should mark any newly visited urls as visited.

As discussed in class, we should use `asyncio.gather` for this. One
easy approach to this is to create a list of coroutines, perhaps like
this:

```
coros = [ self._fetchAsync(url) for url in urls_to_visit ]
bodies = asyncio.gather(*coros)
```

Now we'll need to run `_extractLinks` on all of the resulting bodies.

## Async Crawling

Once we're happy with the `visitAsync` method, we can move on to the
`crawlAsync` method. In addition to accepting a `max_depth` argument,
the function should allow for a `batch_size` to be set as part of the
calling arguments. It should default to 5.

The code itself, should either pull out the next `batch_size` elements
from the queue, or all the remaining elements if there is not enough
to fill the batch. Then you'll calls `_visitAsync` on those urls.

## Testing

How can you test this to confirm that the results of the synchrounous
call and the asynchronous call are the same? Come up with a solution,
even if it's a partially manual solution. Describe your approach and
add any supporting information in your `answers.md` file.

You should be able to time the resulting function in the same way we
timed the original synchronous one.

```python
    start_time = time.time()
    Crawler("https://new.cs.unca.edu").crawlAsync(max_depth=2, batch_size=5)
    elapsed_time = time.time() - start_time
    print(f"crawlAsync took {elapsed_time:.3f} seconds to complete.")
```

Experiment with the batch size and see how it impacts the
results. Show the results in your `answers.md` file.

## Submitting

Create a pull request against the main Softawre Engineering repository
and mention us in a comment.