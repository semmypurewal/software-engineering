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

If you see the help output, you're ready to go. If you're in Windows
10 and see that the command is not found, check the [FAQ](faq.md).

## Set up your Github SSH Keys

To clone, the repository you'll have to use ssh, which means you'll
need to share your SSH public key with Github. Github has [a great
guide on how to do
this](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/adding-a-new-ssh-key-to-your-github-account),
but do let me know if you run into any issues.

This is essentially two steps.

1. Create a new ssh key (unless you want to reuse an existing one)

```
$ ssh-keygen -t ed25519 -C "your_email@example.com"
```

2. Copy the contents of the key file and paste it into the Github settings.

```
$ cat ~/.ssh/id_ed25519.pub
[ ... REDACTED ... ]
```

You can now cut and paste the REDACTED part into your github account. If you're on a Mac, you can use `pbcopy` to automatically copy it to your clipboard:

```
$ cat ~/.ssh/id_ed25519.pub | pbcopy
```

## Clone Your Forked Repository

Make sure the Git CLI is installed on your machine. You can confirm that by running

```
$ git --help
```

If you see the help output, you're ready to go. If you don't you'll
probably have to configure your path.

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

NOTE: This was removed. Don't do this anymore. See the [FAQ](faq.md).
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

If you had trouble getting your environment set up and left class
without seeing cards on the screen, then follow the "Alternate
Submission" instructions below.

If you saw cards on the screen, then get your code working as best as
you can and do the following. Start by committing your code to your
local git branch and push your changes to your fork.

See the changes you made with one of the following subcommands. The
`diff` subcommmand will show all changes across files, while the
`status` command will show the files that have changed in red.

```
$ git diff
```

```
$ git status
```

Now add your changes to Git's "staging" area. You can add all of the
changes with `.` or you can add files one by one by calling this
multiple times with the name of the files instead of the `.`.

```
$ git add .
```

You can see that things were correctly added to the staging area by
running the `status` subcommand again.

```
$ git status
```

Now commit with a meaningful commit message.

```
$ git commit -m "moved everything to the client"
```

You can repeat this process for multiple changes, so you may have more
than one commit.

Now push to your branch to your fork. Notice that `my_lab1_work` is
whatever you called your branch above.

```
$ git push origin my_lab1_work
```

Once it's there, you can go to the github GUI and create a pull request!

In the pull request description answer the following questions.

1. Explain, at a high-level, the implementation details of your solution(s).
2. Did you consider any other approaches? Why did you land on this one?
3. How did you test your changes?
4. What are some problems with this software architecture?
5. What did you learn?

## Alternate Submission

If you left class on Thursday without seeing cards on the screen, then
you'll need to /at minimum/ get those cards showing up and upload a
screenshot that shows they are working to the Moodle Lab submission
page. Let me or Sarah know if you get stuck so that you don't fall
behind for Lab 2!