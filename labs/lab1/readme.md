# Lab 1

There are a few goals with this lab.

1. Set up a Github account.
2. Get access to the course repository.
3. Set up WSL (if needed), Git and Docker on your laptop
4. Experience that "first day on the job" feeling.

## Github Setup

To obtain access to our course repository, you'll need to [set up a
Github
account](https://docs.github.com/en/get-started/onboarding/getting-started-with-your-github-account)
and send me your userid. Then I can add you to the repository.

Once you're logged into Github and can [access this
link](https://github.com/cs-at-unca/software-engineering), you're all
set!

## Fork the Repository

Now you should be able to [fork the
repository](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo)
by clicking the button in the upper right hand corner of the
repository page in Github.

## Environment Setup

If you're running windows, you'll need to start by [installing
WSL](https://learn.microsoft.com/en-us/windows/wsl/install).

After that, install Docker Desktop.

* [Install Docker Desktop on Windows](https://docs.docker.com/desktop/install/windows-install/)
* [Install Docker Desktop on Mac](https://docs.docker.com/desktop/install/mac-install/)
* Linux Users -- Google instructions for your distro or talk with me

Once it is installed, you should be able to open a terminal/shell prompt and type

```
$ docker --help
```

If you see the help output, you're ready to go. If you don't you'll
probably have to configure your path.

## Set up your Github SSH Keys

To clone, the repository you'll have to use ssh, which means you'll
need to share your SSH public key with Github. Github has [a great
guide on how to do
this](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/adding-a-new-ssh-key-to-your-github-account),
but do let me know if you run into any issues.

## Clone Your Forked Repository

Make sure the Git CLI is installed on your machine. You can confirm that by running

```
$ git --help
```

If you see the help output, you're ready to go. If you don't you'll
probably have to configure your path. (And, yes, I cut and paste that
line from above).

Once you have git installed, you'll want to clone your forked repository.

```
$ git clone git@github.com:[YOUR USER NAME]/software-engineering.git
```

This should pull down the repository in your current directory. You
can enter the repository with the `cd` command.

```
$ cd software-engineering
```

## Set Up Your `.env` File

Note: I have only tested this in linux. If it doesn't work for you,
let me know ASAP. This shouldn't be required to complete the lab, but
it will make your life easier in various ways.

Go into the lab1 directory.

```
$ cd labs/lab1
```

Copy the `.env.EXAMPLE` file.

```
$ cp .env.EXAMPLE .env
```

Now we need to find your user id and group id. Run the following
commands:

```
$ id -u
1028
$ id -g
1001
```

Now edit your `.env` file. You'll need to update it with the previous
values so it looks something like this:

```
UID=1028  # use the result from the previous commands
GID=1001  # use the result from the previous commands
```

## Create a Branch for Your Work

This will create a branch in the forked version of your repository so you can work.

```
$ git checkout -b my_lab1_work
Switched to a new branch 'my_lab1_work'
$ git push origin my_lab1_work
Total 0 (delta 0), reused 0 (delta 0), pack-reused 0
remote:
remote: Create a pull request for 'my_lab1_work' on GitHub by visiting:
remote:      https://github.com/semmypurewal/software-engineering/pull/new/my_lab1_work
remote:
To github.com:semmypurewal/software-engineering.git
 * [new branch]      my_lab1_work -> my_lab1_work
```

Now you can work in this branch while keeping your fork synced.

## Run the App

Now you're ready to start the lab!

```
$ docker compose up
```

It will take a few seconds to build and run everything, but once it's
there you should be able to edit the UI code and the server code, and
you'll enjoy automagic reloading on both!

You can open your browser at `http://localhost:8000` to see the app in
action.

## Lab Instructions

The goal of this app is to play a simple draw poker game. Basically it
should work as follows:

1. The app should deal a 5 card hand.
2. The player can select 3 cards to discard (4 if there's an ace, but
the player has to keep the ace)
3. Once the cards are selected, the player can click a "draw" button
which will replace the already dealt cards with new cards.

One problem with the current code is that duplicate cards can be
dealt. This should not happen (it should be as close to dealing from a
real deck as possible).

## Submission

Commit and push your changes to your fork, and create a pull request
to the original repository.

In the pull request description answer the following questions.

1. Explain, at a high-level, the implementation details of your solution(s).
2. Did you consider any other approaches? Why did you land on this one?
3. How did you test your changes?
4. What are some problems with this software architecture?
5. What did you learn?


