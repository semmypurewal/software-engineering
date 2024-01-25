# Lab 2 -- Developer Environments

The goals with this lab are as follows:

1. Let's make sure your environment is working and iron out any remaining issues.
2. Set up VS Code
3. Practice with the Linux command-line

## VS Code Exercises

### Installation

1. Install VS Code. When you’re done, please [install the following VS
Code
Extensions](https://code.visualstudio.com/docs/editor/extension-marketplace):
    * [Prettier - Code
      formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
      (by Prettier should have the blue “verified” badge)
    * [Remote
      Development](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.vscode-remote-extensionpack)
      (by Microsoft)

### Command Palette

1. Open the command pallette with Ctrl-Shift-P or Cmd-Shift-P on a
Mac.
2. This is a shortcut to all of VS-Code's commands. For example,
type `settings.json` and open the User Settings.
3. You'll edit this file in the next step.

### Configure Prettier

2. Configure Prettier
    * [Configure "Format on Save" using
      Prettier](https://www.robinwieruch.de/how-to-use-prettier-vscode/)
    * Check to make sure things are autoformatting on save by cutting
      and pasting the following code:

```javascript
function foo(a, b) {const c=a+b; const d = c**2; return c+d;}
```

### Configure SSH
1. If you haven’t already, register for a CSCI account here:
https://canton.cs.unca.edu/register. This will allow you to set (or
reset) your password. Your username is the same as your email address
(without the @unca.edu).

2. Verify that you can ssh into arden as follows:
    * Open the command line / terminal
    * Type: ssh your_username@arden.cs.unca.edu
    * Enter your password when prompted
    * type ls -la at the command prompt (this should be your home directory)
3. Make a remote connection via VS code:
    * Click the blue icon in the lower left-hand corner of VS Code
    * Click “connect to host”
    * Enter your credentials (your_username@arden.cs.unca.edu)
    * Enter your password when prompted
    * Open your home directory
4. Make the simplest homepage imaginable:
    * Create a file called index.html inside of your public_html folder.
    * Edit the file (e.g., add “hello world”)
    * Save it
    * Look at it on http://cs.unca.edu/~your_username

## Set Up Git (again!)

You can run all of these commands from the remote terminal in VS Code,
or you can SSH in directly. To open a terminal in VS Code, open the
command pallette and type in "Terminal" and select "Terminal: Create
New Terminal". It should open a terminal connected to Arden.

### Create an SSH key

In Lab 1 we created an ssh key for Github on your local machine. We'll
now create one on Arden. Use this command:

```
$ ssh-keygen -t ed25519 -C "[your userid]@unca.edu"
```
When you do this, you'll be asked to set a passphrase. That's just an
added layer of security, but not necessary.

Once you run this, check to see that the key has been correctly
generated.

```
$ ls ~/.ssh
id_ed25519  id_ed25519.pub
```

You should see your public key (`id_ed25519.pub`) and your private key
(`id_ed25519`). **Never share your private key**, but you can share
your public key. You can see the contents of your public key by
"catting" it:

```
$ cat ~/.ssh/id_ed25519.pub
ssh-ed25519 AAAACWHATEVERWHATEVERWHATEVERWHATEVERWHATEVERWHATEVERNODN [your userid]@unca.edu
```

Copy the key to your clipboard, and go to your github settings and add it.

### Check out our repository

Now that we have our credentials set up, let's clone your fork of our
class repository.

```
$ git clone git@github.com:[your github userid]/software-engineering.git
```

You can confirm it's there by listing the contents of your current
directory. If this works, your ssh key is set up correctly!

***Pro-Tip: You can set up passwordless authentication in arden with this cool trick***

```
$ ssh-copy-id [username]@arden.cs.unca.edu
```

While we're here, let's configure git by generating your `.gitconfig`.

```
$ git config --global user.name "Your Name"
$ git config --global user.email youremail@example.com
```

You can see if you set it up correctly by catting out `~/.gitconfig`.

Now let's experiment with the command line.

## Command Line Exercises

### Navigation
1. Figure out which directory you’re in (use `pwd`)
2. Navigate to the lab2 directory inside your repository (use `cd`,
confirm with `pwd`)<br>
3. Use the tab key to autocomplete the path
4. Use the up and down keys to revive old commands
5. Use the history command to see the commands you’ve issued in the
past

### Create
1. Create a file inside lab2 called `answers.md` (use touch).
2. Open the file in VS Code.
3. Using google, find a markdown tutorial. What is Markdown?
4. Add a header called "Question 1" to the top of the markdown file,
and add your answer underneath.
5. Using markdown, add a clickable link to the tutorial you picked
under your header.

### List
1. Verify that your new markdown file exists in your current directory
(use `ls`)
2. What other markdown files do you see there? Add your answers to
this and the following under the header "Question 2".
3. Navigate to your home directory (use `cd ..`), and list the files
and folders. How many files do you see there?
3. Navigate to your home directory, and list all of the files and
folders in your home directory including hidden files (use ls
-al). How many files do you see there? What's the difference between?
3. List all of the files and folders in your home recursively, Try:
    * `tree . -La 1`
    * `tree . -La 2`
    * `tree . -la`
4. What is the difference between capital `-L` and lowercase `-l` above?


### Read
1. Navigate back to the `lab2` directory. Cat the contents of
`readme.md` (use `cat`)
2. Inspect the file using some of the other read commands (e.g.,
`less`, `head`, `tail`, `wc`).<br>
3. What does the `wc` command do? Can you use it to count the number
of lines in a file, instead of the number of words? Try running `man
wc` to find out!
***Pro-tip:*** For `less`, `head`, `man`
and `tail`, use the space bar to scroll down, and “q” to quit

### Write
1. Navigate to your `public_html` directory. Append the sentence
“Hello World” to the contents of your `index.html` file (`echo "Hello
World" >> index.html`).
2. Do it again.
3. Read the contents of index.html (use `cat`)
4. Now replace the contents of index.html with “Goodbye” (`echo
"Goodbye" > index.html`)
5. Read the contents of `index.html` (use `less`)
6. You can also use the >> and > operators to direct the output of the
terminal to a non-existant file: `echo 'Yo yo' > new.txt`
7. Read ‘new.txt’ (use `cat`)
8. Now remove it (`rm new.txt`)
9. What is the the difference between `>>` and `>`? Add this to your
answers.md file under a "Question 3" header.

### Move & Copy
1. Copy a directory and all subdirectories (try: `cp -r my_folder
copy_of_my_folder`)
2. Copy a file (try: `cp foo.txt bar.txt`)
3. Rename a file (try: `mv bar.txt bar1.txt`)
4. Move a file to a parent directory (try `mv bar.txt ../.`)

### Search

Use grep to search for files for strings / text. Navigate back to the
`software-engineering` directory.

1. Find the word “Docker” in your current directory or any descendents
(try: grep "Docker" ./ -r)
2. Use google or Chat GPT to figure out how to turn off
case-sensitivity for grep, so that you can find all instances of
"Docker" or "docker" with a single command.
3. How many results did you find? Add this under the "Question 4"
header.
4. What did you use to figure out how to turn off case-sensitivity?

### Make a Bash Script

You can also combine multiple commands into a bash script (use the .sh
extension). Let’s make a bash script that sets up a basic client-side
web app in your current directory. Try the following:

* Create a script called `start-web-prj.sh`
* Add the following lines of code to the script:

```bash
# 1. Create a new directory called "src"
mkdir src

# 2. Navigate into it:
cd src

# 3. Create a new starter index.html file:
echo '''
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css" />
    <title>Hello World</title>
</head>

<body>
    <h1>Hello World</h1>
    <p>Your starter file.</p>
</body>

</html>
''' > index.html

# 4. Create a new starter style.css file:
echo '''
body * {
    box-sizing: border-box;
}
body {
    font-family: Arial, sans-serif;
}
''' > style.css

# 5. Navigate to original directory:
cd ..

# # 6. Open the index.html file in a web browser:
# open src/index.html
```

When you’re done, execute the script as follows:

```
$ bash ./start-web-prj.sh
```

Take a look at the new src folder (and nested files) that were created by typing:

```
$ tree .
```

## OS Environment Exercises
One problem with `./start-web-prj.sh` is that you have to give the
full path to run it. You'll typically want to have a set of useful
scripts/programs that you can access just like any other installed
program. I keep those in my home directory, in a special directory
called `bin`. Let's set up a new bash script and make it runnable from
any directory.

Start by creating the `bin` directory in your home directory and add
the following script called `hello`.

```bash
#!/bin/bash

echo "hello world"
```

Now we'll need to change permissions to make it executable. From the
`bin` directory, run the `chmod` command.

```
$ chmod 700 hello
```

Now you should be able run it directly.

```
$ ./hello
hello world
```

Let's add it to our path. We'll modify our `.bashrc` file in our home
directory, and add the following line to the end.

```bash
export PATH="$PATH:$HOME/bin"
```

Now we force the shell to re-read our `.bashrc` file. Navigate back to
your home directory if you're not already there.

```
$ source .bashrc
```

Now you should be able to run your script from anywhere as thought it
were a "real" command!

```
$ hello
hello world
```

## Docker Revisited

Now that we have more experience with the command line, let's check
out our docker environment on our local machine again. First, make
sure your fork is synced on github.

This time, we'll try to set up the `.env` file again now that I've
made changes.

Complete the following from memory (as best as you can).

**NOTE: These are not on Arden, they are on your local machine**

1. Navigate to the `software-engineering` directory.
2. Check out main (`git checkout main`)*
3. Pull the latest changes `git pull origin main`
4. Navigate to the lab2 directory.
5. Check out a new branch (`git checkout -b my_lab2_work`)
6. Copy the `.env.EXAMPLE` file to a new file called `.env`
7. Edit the `.env` file as described in the comments
8. Run `docker compose` and see if you have any success.
9. Assuming everything works, create a screenshot of the poker hand
and save it in the `lab2` directory.

* if git won't let you check out main, you may need to stash or commit
  your local changes first

## Submission

Now we have a problem. Our `answers.md` file is on arden, and our
screenshot.png is on our local machine. How can we get `answers.md` to
our local machine for submission? Ask Chat GPT how to use the `scp`
command to copy a remote file to a local computer over SSH, and copy
your `answers.md` file to your the `lab2` directory of your local
machine.

Once that's done, we'll submit this lab as a pull request
again. First, navigate to the `software-engineering` directory. Let's
use git to see what's changed.

```
$ git status
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        labs/lab2/answers.md
        labs/lab2/screenshot.png

nothing added to commit but untracked files present (use "git add" to track)
```

The only thing that's changed in my repository is there are new
untracked files called `answers.md` and `readme.md`. You may have
other changes, but these are the only two we really care about.

```
$ git checkout -b my_lab2_work
Switched to a new branch 'my_lab2_work'
```

Now let's add the new file to git's "staging" area.

```
$ git add labs/lab2/answers.md
$ git add labs/lab2/screenshot.png
$ git status
On branch my_lab2_work
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   labs/lab2/answers.md
        new file:   labs/lab2/screenshot.png
```

This tells us the only changes we're adding are the new files. Make
sure you've configured your e-mail address and name in git (as
described above). Let's commit our change.

```
$ git commit -m "adding lab2 answers and screenshot"
```

Great! Now we can push to our fork.

```
$ git push origin my_lab2_work
Enumerating objects: 8, done.
Counting objects: 100% (8/8), done.
Delta compression using up to 8 threads
Compressing objects: 100% (4/4), done.
Writing objects: 100% (5/5), 432 bytes | 72.00 KiB/s, done.
Total 5 (delta 2), reused 0 (delta 0), pack-reused 0
remote: Resolving deltas: 100% (2/2), completed with 2 local objects.
remote: 
remote: Create a pull request for 'my_lab2_work' on GitHub by visiting:
remote:      https://github.com/semmypurewal/software-engineering/pull/new/my_lab2_work
remote: 
To github.com:semmypurewal/software-engineering.git
 * [new branch]      my_lab2_work -> my_lab2_work
```

Notice that github gives you a url that you can use to set up a pull request. Click that. In the description field, tell us a few things you learned in this lab. If you weren't able to get the screenshot, make sure you tell us the issues that you hit, and how you tried to solve them.

### Summary

* Make sure you know some basic shell commands, and specifically how to navigate, search, create, delete, copy, read, and move files.
* Make sure you can ssh into another server.
* Make sure your VS code editor is set up.
* Make sure you know how to open, edit, save, and exit either vim or emacs.
* If you have additional time, play around with the poker program some
  more and see how far you can get to a reasonable solution, given
  what we talked about in class on Tuesday.