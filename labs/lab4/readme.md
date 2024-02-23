# Lab 4 -- Docker and Poetry

The goals with this lab are as follows:

1. Let's experiment with Docker!
2. Practice with adding and leveraging dependencies.
3. We'll gain some more experience with Python.

## Getting Started

You will do this lab entirely on your own machine (no logging into Arden).

Your `software-engineering` fork and repository is probably a mess at
this point, so let's start fresh. You can either delete your existing
clone of the repository, or simply rename it to something else. If
you'd like to be on the safer side, you can just rename it using the
`mv` (move) command:

```
$ mv software-engineering software-engineering-OLD
```

To delete it, first make sure you're in the right directory that
contains `software-engineering` and then you can delete it with `rm`
(remove):

```
$ rm -rf software-engineering
```

The `-rf` means "recursively force." It's generally a bad idea to do
that unless you're 100% sure you are okay with deleting everything in
the specified directory.

Now let's reclone the repository. If your fork is in good shape and
can be synced, then do so now and clone it. If your fork is not in
good shape, you can either delete it and refork it, or you can just
clone the main repository. Either way, Make sure you use the `git`
protocol, not `https`.

Once you have a fresh new copy of the repository, go into the
`labs/lab4` directory and create a new branch. Don't forget this step!
:P

Now you're ready to complete the rest of this lab. As usual, you'll
write your answers (including the answers to "What do you see?") in an
`answers.md` file.


## Docker Experimentation

First, let's run the Docker `getting-started` tutorial from the
command line.

```
$ docker run -dp 3000:80 docker/getting-started
2fa6e0549bc94bfa20132d5ccf5beb2e1ed19a3b712055b21990ae358ac8677d
```

Your container is running, and we can prove that by going to
[http://localhost:3000](http://localhost:3000), where you should see
the tutorial running. You can also list all running containers.

```
$ docker container ls
CONTAINER ID   IMAGE                    COMMAND                  CREATED         STATUS         PORTS                               NAMES
f2a163e91eb0   docker/getting-started   "/docker-entrypoint.…"   4 seconds ago   Up 3 seconds   0.0.0.0:80->80/tcp, :::80->80/tcp   frosty_elion
```

Your entries might looks slightly different than mine. Let's try to run it again.

```
$ docker run -d -p 3000:80 docker/getting-started
```

What do you see? You should see an error that mentions the port (3000)
is already allocated. So let's try something slightly different.

```
$ docker run -d -p 3001:80 docker/getting-started
```

Note that we changed the `-p` argument from `3000:80` to
`3001:80`. The `-p` specifies port-forwarding from the host computer
to the container. In this case, we're saying "proxy all network
traffic on port 3001 of the host computer to port 80 on this
container."

You can confirm it's working by going to
[http://localhost:3001](http://localhost:3001).

Now try to run a third copy of the container running on port
8000. Confirm it works.

Let's take a look at your running containers. What do you see?

Note every container has a `CONTAINER ID` and a `NAME`. Those values
are interchangeable, but the `NAME` makes it easy to reference the
container in subsequent commands. Let's kill the container running on
port 3000.

```
$ docker container kill [CONTAINER ID]
```

Next, kill the container running on port 8000, but this time use the
name. Now list your running containers again. What do you see?

You can see all of your containers, including those that aren't
running by adding the `-a` flag to the `docker container ls`
command. You will probably see several there. You can clean them up by
running

```
$ docker system prune
```

How much space was reclaimed? Docker images and containers take up
quite a bit of space, so you'll probably want to run this from time to
time. Let's go ahead and kill the last running container (on port 80).

## Python in Docker

Docker containers typically have a start command and run until they
are finished. Try it.

```
$ docker run python:latest
```

Nothing. Let's try running an explicit command.

```
$ docker run python:latest python --version
Python 3.11.2
```

In this case, we added a command to the end of our run script. We can
also run our containers _interactively_. We just need to add the `-it`
flag. (Technically that's two flags, one for _interactive_ and one for
_tty_). This time we'll run Python 2.7.

```
$ docker run -it python:2.7
Python 2.7.18 (default, Apr 20 2020, 19:27:10)
[GCC 8.3.0] on linux2
Type "help", "copyright", "credits" or "license" for more information.
>>> print "hello world"
hello world
>>> exit()
```

Now try running the same commands in `python:latest`. What do you see?
(Hint: you should get an error because Python 3+ requires parens in
`print` statements).

Now let's try creating a program and running it in the container. Open
your text editor and let's create the classic Hello World program in
Python. Save it in a file called "hello.py".

```
def main():
    print("hello world")

if __name__ == "__main__":
    main()
```

First, let's run the program directly on your machine. First, what
version of python is installed on your machine? (Hint: see the command
above)

```
$ python hello.py
hello world!
```

Now let's try to run it in docker in the natural way.

```
$ docker run python:latest python hello.py
```

What do you see? The container can't seem to find the file, but it's
right there in the directory! What gives?

The container runs on your system, but is isolated from it. That means
it can't access the file system unless you specifically grant it
access. In order to do so, we need to mount our local directory
somewhere on the container. The easiest way to do that is with the
`-v` (volume) flag.

It's similar to the `-p` flag we described above which forwards ports
from your host machine to the container. The `-v` flag mounts a
directory on your host's filesystem to a directory on your
container. Let's try it.

```
$ docker run -v .:/app python:latest python /app/hello.py
```

Take a moment to look at that command before you run it. Note that
we're mapping the current directory (`.`) to the directory (`/app`) on
the container. When we run the python command, we need to be explicit
about the location of the file /on the container/.

## Poetry

Instead of running single commands, let's actually login to our
container and experiment interactively.

```
$ docker run -v .:/app -it python:latest bash
```

What command are we running in the container?

Now we're logged into the container and can look around the
filesystem. Notice what happens when you list the contents of the
directory.

```
root@0c759ff2bc79:/# ls
app  bin  boot  dev  etc  home  lib  lib64  media  mnt  opt  proc  root  run  sbin  srv  sys  tmp  usr  var
```

Our `/app` directory is there. Go into that directory and take a
look. You should be able to see your the files on the host machine!

We're going to use Poetry to set up a new Python project. First, let's
install Poetry on your container.

```
$ pip install poetry
```

You may see some warnings about running `pip` as root. Don't worry,
we'll get back to that.

Now we'll initialize a Poetry project in our repository.

```
$ poetry init
```

Follow the prompts (don't define dependencies at this time), then list
the contents of the directory. What do you see?

Poetry tracks dependencies and other project-related settings in a
`pyproject.toml` file. What's the equivalent file for JavaScript?

Use the `cat` command to print the contents of your `pyproject.toml`
file.

Let's add a dependency. We'll add the `requests` python module which
will allow us to make http requests.

```
$ poetry add requests
```

Use the `cat` command to print the contents of your `pyproject.toml` file. How did it change?

Let's refactor our python script. Modify it so it looks like this.

```
import requests


def main():
    print("hello world")
    result = requests.get("https://www.example.com")
    print(result.text)


if __name__ == "__main__":
    main()
```

Run this script on your container. What do you see?

That's right, there's an error. Because Poetry creates a virtual
environment, the `requests` module is not directly available. Instead
you have to run the script via Poetry to run it in the appropriate
virtual environment.

```
# poetry run python hello.py
```

In the Project 1 backend, we used a curl script to make http requests
when testing our server. You could rewrite that using Python now if
you'd like! Instead of `result.text` you could use `result.json()`
instead! Don't do that now, though.

Instead, let's change the code to print the contents of
`https://new.cs.unca.edu` instead. What do you see?

Now we'll use another dependency called
[BeautifulSoup4](https://pypi.org/project/beautifulsoup4/) to parse
the resulting html and pull out all the links.

First, add beautifulsoup4 as a dependency to your Poetry
project. Next, read [the
documentation](https://www.crummy.com/software/BeautifulSoup/bs4/doc/). It
has some sample code that shows how to print out all the links.

You'll want to add the links as strings to a list, filtering the list
so only the strings that start with `https` remain. After that, you'll
want to fetch the content of all those pages and collect all the links
from those pages. A new Python function will probably be helpful here,
but you can do it without that.

What's the total number of links you've found at the second level?

## Cleaning Up

Let's exit our container. Now list the contents of your directory. You
should see that `pyproject.toml` file and `poetry.lock` file that you
created inside the container. Open it and try to edit it. What
happened!?!

Well your file is read-only because it's owned by root. You can
confirm this by listing the contents of the directory with the `-a`
flag.

```
$ ls -alh
total 40K
drwxr-xr-x. 1 semmy semmy   84 Feb 16 16:14 .
drwxr-xr-x. 1 semmy semmy   32 Feb 16 05:53 ..
-rw-r--r--. 1 semmy semmy  413 Feb 16 16:04 hello.py
-rw-r--r--. 1 root  root   19K Feb 16 15:51 poetry.lock
-rw-r--r--. 1 root  root   305 Feb 16 15:51 pyproject.toml
-rw-r--r--. 1 semmy semmy 9.3K Feb 16 16:14 readme.md
```

This is because your container runs as userid 0, which is root, by
default. So when it creates files on your host fileystem, the file is
owned by that user. Remember the `.env` file we created in the earlier
labs? It's designed to fix this problem. We'll talk about it in more
detail soon.

In the meantime, you can fix this by running the `chown`
command. You'll need to run it with `sudo` since the files are owned
by root. You'll need to replace my name with your username.

```
$ sudo chown semmy:semmy poetry.lock
$ sudo chown semmy:semmy pyproject.toml
```

## Submitting

Push your branch and create a pull request against the main
repository. Add me as a reviewer.