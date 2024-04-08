---
title: "Concurrency"

revealOptions:
  transition: 'fade'
  center: false
---
## Important Dates

- **Today: April 9**: Lab 7 (Spotify) Due
- **Today: April 9**: Concurrency
- **Thurs, April 11**: Databases, Lab 8
- **Tues, April 16**: Lab 8 Due, Project 3 assigned, DBs
- **Thurs, April 18**: Back-End App Architectures
- **Tues, April 22**: Symposium
- **Thurs, April 24**: More MVC, Project 3 Work
- **Tues, April 29**: Project 3 Due, Scalability
- **Tues, May 7**: Final Exam (8AM)
---
## What is Concurrency?
---
## Why do we care?
---
## Multi-Process Concurrency
- Relies on OS Scheduler
- Coordination happens over Pipes and Sockets
---
## Multi-Process Concurrency

Single Process Program
```c
#include <stdio.h>
#include <unistd.h>

int main() {
    // get the process id of the running process
    int my_pid = getpid();
    printf("hello from process %d\n", my_pid);
}
```
---
## Multi-Process Concurrency

Multi-Process Program
```c
int main() {
    int my_pid = getpid();
    
    // copy this process to a new process
    int pid = fork();

    // child pid is 0, parent pid is my_pid
    if (pid == 0) {
        // do stuff in child process
        printf("hello from child process %d\n", getpid());
    } else {
        // do stuff in parent process
        printf("hello again from process %d\n", getpid());
    }
}
```

---
## Multi-Process Concurrency
Trade-offs
- Pro: Conceptually simple:
  - Processes have their own address space

- Con: Post-fork program coordination
  - pipes
  - sockets

- Con: Lose control of child
- Con: Not portable (Windows does not have fork)
---
## Multi-Threaded Concurrency
- Relies on OS scheduler
- Threads live inside a process
- Memory is shared
---
## Multi-Threaded Concurrency

Single-Threaded Program
```c
#include <pthread.h>
#include <stdio.h>

// shared global variable
int count = 0;

// shared global constant
int NUM_ITERATIONS = 10000;

void *increment_count() {
    for (int i = 0; i < NUM_ITERATIONS; i++) {
        count++;
    }
    return NULL;
}

int main() {
    increment_count();
    printf("count at end of program: %d\n", count);
}
```
---
## Multi-Threaded Concurrency

Double-Threaded Program
```c
#include <pthread.h>
#include <stdio.h>

// shared global variable
int count = 0;

// shared global constant
int NUM_ITERATIONS = 100000;

void *increment_count() {
    for (int i = 0; i < NUM_ITERATIONS; i++) {
        count++;
    }    
    return NULL;
}

int main() {
    pthread_t thread1;
    pthread_t thread2;
    
    pthread_create(&thread1, NULL, &increment_count, NULL);
    pthread_create(&thread2, NULL, &increment_count, NULL);

    pthread_join(thread1, NULL);
    pthread_join(thread2, NULL);
    printf("count at end of program: %d\n", count);
}
```
---
## Multi-Threaded Concurrency

Double-Threaded Program With a Lock
```c
#include <pthread.h>
#include <stdio.h>

// shared global variable
int count = 0;

// shared global constant
int NUM_ITERATIONS = 100000;

// shared global lock
pthread_mutex_t lock;

void *increment_count() {
    for (int i = 0; i < NUM_ITERATIONS; i++) {
        pthread_mutex_lock(&lock);
        count++;
        pthread_mutex_unlock(&lock);
    }    
    return NULL;
}

int main() {
    pthread_t thread1;
    pthread_t thread2;

    pthread_mutex_init(&lock, NULL);
    
    pthread_create(&thread1, NULL, &increment_count, NULL);
    pthread_create(&thread2, NULL, &increment_count, NULL);

    pthread_join(thread1, NULL);
    pthread_join(thread2, NULL);
    printf("count at end of program: %d\n", count);
}

```
---
## Multi-Threaded Concurrency

Trade-offs
- Pro: Shared Memory
  - Threads share a single address space

- Pro: More portable (Windows has pthreads now)

- Con: Shared Memory
  - Managing locks is hard, conceptually
  - Deadlocks

- Con: Lock contention is expensive
---
## Observations
- Processes/Threads are very general approaches to concurrency
- They work well in CPU-bound and I/O-bound situations
- Many problems (esp in the web world) are I/O-bound
---
## I/O Bound Examples
- Waiting for a user to do something
- Waiting for a Database to return
- Waiting for a request to come in
---
## AsyncIO
- Don't block while waiting for something to happen
- Functions are only interruptable when waiting for I/O
- An Event Loop restarts the function when the I/O completes
---
## Node.js
- Node.js consists of 2 technologies:
  - Google's V8 JavaScript Engine
  - libuv, a C-based event loop abstraction

- libuv is part of the Node.js project, but is frequently used outside of Node.js
---
## Node.js

Node.js with Callbacks

```javascript
function main() {
  request("https://new.cs.unca.edu", (err, response) => {
    if (err) {
      throw err;
    }
    console.log(response);
  });

  request("https://www.example.com", (err, response) => {
    if (err) {
      throw err;
    }
    console.log(response);
  });

  console.log("waiting...");
}
```
---
## Node.js

What does `request` look like?

```javascript
function request(url, callback) {
  let response = "";

  https.get(url, (res) => {
    res.on("data", (data) => {
      response += data;
    });

    res.on("end", () => {
      callback(null, response);
    });

    res.on("error", (error) => {
      callback(error);
    });
  });
}
```
---
## Node.js

A "Promise" Version

```javascript
function main() {
  request("https://new.cs.unca.edu", (err, response) => {
    if (err) {
      throw err;
    }
    console.log(response);
  });

  request("https://www.example.com", (err, response) => {
    if (err) {
      throw err;
    }
    console.log(response);
  });

  console.log("waiting...");
}
```
---
## Node.js

What does `request` look like now?

```javascript
function request(url) {
  return new Promise((accept, reject) => {
    let response = "";

    https.get(url, (res) => {
      res.on("data", (data) => {
        response += data;
      });

      res.on("end", () => {
        accept(response);
      });

      res.on("error", (error) => {
        reject(error);
      });
    });
  });
}
```
---
## Node.js

async/await is syntactic sugar over promises

```javascript
async function main() {
  let resultA = await request("https://example.com");
  console.log(resultA);

  let resultB = await request("https://new.cs.unca.edu");
  console.log(resultB);

  console.log("wait...what happened?");
}
```
---
## Node.js

await "blocks" the current function

```javascript
  request("https://example.com").then((result) => {
    console.log(result);
    request("https://new.cs.unca.edu").then((result) => {
      console.log(result);
      console.log("wait...what happened?");
    });
  });
```
---
## Node.js

Promises can be parallelized in a single function:

```javascript
async function main() {
  let [resultA, resultB] = await Promise.all([
    request("https://example.com"),
    request("https://new.cs.unca.edu"),
  ]);

  console.log(resultA);
  console.log(resultB);

  console.log("parallelism restored!");
}
```
---
## AsyncIO

- Most programming languages support some form of "native" AsyncIO now
- Unfortunately, it's generally "opt-in"
---
## Python

In Python, the analogue of a "Promise" is a "Coroutine"

```python
import asyncio


async def main():
    print("hello async!")


if __name__ == "__main__":
    asyncio.run(main())
```
---
## Python

...and `Promise.all` becomes `asyncio.gather`

```python
import asyncio


async def coroA():
    await asyncio.sleep(1)
    print("I'm coroutine a!")


async def coroB():
    print("I'm coroutine b!")


async def main():
    await asyncio.gather(coroA(), coroB())


if __name__ == "__main__":
    asyncio.run(main())
```
---
## Python

When picking dependencies, make sure they are async!

```python
import aiohttp
import asyncio


async def request(url):
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            return await response.text()


async def main():
    [resA, resB] = await asyncio.gather(
        request("https://example.com"), request("https://new.cs.unca.edu")
    )

    print(resA)
    print(resB)


if __name__ == "__main__":
    asyncio.run(main())
```
---