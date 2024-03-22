# Activity 2 -- Getting Started with Front-End Engineering

This activity is designed to be completed entirely in class.

The goals with this activity are as follows:

1. Get Node.js installed on your machine
2. Get some basic experience with front-end tooling
2. Scaffold a basic front-end React.js project from scratch

## Install Node.js

First, let's manually install Node.js. Go to [the Node.js
prebuilt-binaries
page](https://nodejs.org/en/download/prebuilt-binaries) and select
Node.js 20.11.1 for your system. Note that if you're using WSL, you
will actually download the version for Linux, not Windows.

When you download it, you'll end up with a file called
`node-v20.11.1-[something].tar.gz`. The process from here on out is
pretty simple. We just need to untar the program and make sure it
works.

First, decide where you want to untar the program. Most linux
distributions have a directory in the root filesystem called `/opt`
that is specifically for installing optional packages and programs, so
that's a good candidate. Since that directory is owned by root, you'll
probably need to use `sudo` for the following commands.

Another option is just to create an `opt` directory in your home
directory and move it there.

Either way, once we have the file moved to the appropriate place,
we'll untar it.

```
$ tar xvf node-v20.11.1-[something].tar.gz
```

Once you do that, you should be able to go into the directory that is
created, and then into a subdirectory called `/bin`. From there you
can confirm things are working by simply running

```
$ ./node --version
v20.11.1
```

If you see that, congratulations! You've successfully installed
Node.js!

## Set Up Your Path

Now we want to be able to run `node` (and `npm`) from anywhere. To do
so, we'll need to add the `bin` directory from the above section to
our `$PATH` environment variable.

Depending on whether you are using `bash` (which is the default in
Linux) or `zshell` (which is the default on a Mac), you'll need to
edit your home directory's `.bashrc` or `.zshrc` file. All you need to
do is to add a line similar to this:

```bash
export PATH="$HOME/opt/node-v20.11.1-[something]/bin:$PATH"
```

Now we force the shell to re-read our `.bashrc` (or `.zshrc`)
file. Navigate back to your home directory if you're not already
there.

```
$ source .bashrc
```

Now check to see that things are working as expected.

```
$ node --version
v20.11.1
```

## Create a simple Node.js project

Create a new directory to store the code for your project and in that
directory run the following command, answering the prompts (or just
hit enter to accept the defaults).

```
$ npm init
```

This will generate a new `package.json` file. You can see the contents
with the following command.

```
$ cat package.json
```

Next, install React.

```
$ npm install react
```

When you look at the `package.json` file now you should see `react`
added to the dependencies.

If that works, create a new file called `main.mjs` with the following
content.

```javascript
import React from "react";


function main() {
  console.log("hello world");
}

main();
```

You should be able to run this program as follows:

```
$ node main.mjs
hello world
```

If that works, you're all set!
