# Lab 5 -- Static Analysis and Testing

The goals with this lab are as follows:

1. Let's go a bit further with Docker.
2. We'll set up static analysis on our code using flake8, black and isort.
3. We'll practice writing tests.

## Getting Started

You can start fresh like we did in [lab4](../lab4/) or you can keep
working off your same repository. Either way, let's make a new branch.

## Dockerfiles

Last week, we experimented with Docker and used a lot of off-the-shelf
images (like `python:latest`). Often we want to create an image with
some stuff pre-installed on it and then be able to reuse that image or
share it with others. To do that, we use a Dockerfile.

We're going to start by creating a Dockerfile that has Python and
Poetry installed on it. Create the following file and save it as
`Dockerfile`.

```
from python:3.11
RUN pip install poetry
ENTRYPOINT bash
```

This is a tiny Dockefile that simply adds poetry to the base python
image. It also overrides the default behavior of the `python:latest`
image so that the entrypoint is `bash` instead of the Python
interpreter. To build it, we use the `docker build` command from the
directory that has the `Dockerfile`.

```
$ docker build . -t lab5:latest
```

This command builds the image, and tags it with the `lab5:latest`
tag. Once it finishes building, let's see if we can find it.

```
$ docker image ls
```

What do you see? Do you see the image in the list? Now we can run
it. Can you figure out the command to do so from last week's lab? Like
last wee, we'll want to share our current directory with the container
in a directory called `/app`.

Once you're on the container, you can confirm Poetry is there by
running the version.

```
root@1a6479dd4e42:/# poetry --version
Poetry (version 1.8.1)
```

Now we want to create a `pyproject.toml` file for our program, but we
want it created with the correct permissions (unlike last week, when
we created it with root permissions). So on our host machine, let's
run two `touch` commands in the shared directory.

```
$ touch pyproject.toml
$ touch poetry.lock
```

Now let's initialize our `pyproject.toml` file now on our container,
just as we did last week. After that, let's log out of the container
and list the contents of the directory with the `-al` flag. What do
you see? The permissions should be correct.


## Basic Tests

Run your container again using the same command as before.

Let's start by building a basic Card class in a file called `card.py`.

```
class Card:
    def __init__(self, rank, suit):
        self._rank = rank
        self._suit = suit

    @property
    def rank(self):
        return self._rank

    @property
    def suit(self):
        return self._suit

    def __str__(self):
        return f"{self._rank} of {self._suit}"
```

Now let's create a file called `test.py` that tests the Card class.

```
from card import Card
import unittest


class CardTest(unittest.TestCase):
    def test_str(self):
        c = Card("A", "S")
        self.assertTrue(str(c) == "A of S", "Stringified version should be 'A of S'")

if __name__ == "__main__":
    unittest.main()
```

In the assertion, the comparison is called the assertion *predicate*
and the string is a english string representing what should be true.

Now run the `test.py` program on your container. What do you see? If
all goes well, the test passed. Now let's make it fail. You can do
that in a few different ways:

- change `assertTrue` to `assertFalse`
- change the card constructor call to `Card("A", "C")`
- change the assertion predicate to `str(c) != "A of S"`
- change the string in the assertion predicate to `"A of C"`

Make it fail in all of these different ways and see how the error
message changes. Make sure you fix it after you do each.

Let's continue with the Deck class defined in a file called
`deck.py`. Let's have a constructor that loops over all suits and all
ranks to create 52 cards. You can copy the code from Project 1 if you
have access to it.

Once that's done, let's test it. Import your Deck class and add an
additional `DeckTest` class inside your `test.py` file.

```
    def test_init(self):
        d = Deck()
        # assert there are 52 cards in the deck
```

Once your tests are passing, let's run some static analyzers on your
code.

## Static Analysis

We'll start with formatting. In Python, we can use a program called
`black` to autoformat our code. Add it to our poetry project.

```
$ poetry add -G dev black
```

This adds black to our project as a development depenedency. Take a
look at your `pyproject.toml`. What do you see?

Now we can run it and fix all of our formatting issues.

```
$ poetry run black *.py
```

This will run black on all Python files in the _current_
directory. How many of your files were reformatted? Here's what
happened when I ran it on mine.

```
root@bd3c7a9c4668:/app# poetry run black *.py
reformatted test.py
```

Generally, you'll want to have autoformat-on-save set up in your
editor, so you won't have to run this too frequently.

Another great tool to use in Python is called `isort`, which sorts
your import statements. Let's add it to our dev dependencies.

Unfortunately, isort has a quirk that it will change your file
permissions when running it as root in a docker container. We don't
want to do that so we have to add the `--overwrite-in-place` flag.

```
$ poetry run isort --overwrite-in-place *.py
```

What do you see when you run it?

Last but not least, let's add flake8 to our dev depenendencies and run
it, the same way we've run the others. What do you see?

If you see any flake8 errors, fix them. If you don't, then add a
semicolon to the end of one of your lines and you should see one.

## A Simple Check Script

Now we'll revisit what we learned in [lab 2](../lab2) and write a bash
script. This script will be called `check.sh` and it will check if
there are any formatting or linter errors. It should run the following
commands.

```
$ poetry run black --check *.py
$ poetry run isort --check *.py
$ poetry run flake8 *.py
```

It should also exit if any of these commands fail. Talk with Chat GPT
and see if you can figure out how to do that in a bash script. (Note,
it should be a single line).

After running these commands successfully, it should print out a
message saying that everything looks good.


## Poker Hands!

Let's create a `shuffle` and a `deal` method inside our `Deck` class
that deals a cards out. Write a test for the `deal` method, and maybe
one for the `shuffle` method as well, if you can figure out a good way
to do it.

And then let's create a `PokerHand` class. The `PokerHand` class
should have the following methods.

```
deck = Deck()
hand = PokerHand(d.deal(), d.deal(), d.deal(), d.deal(), d.deal())


hand.containsHighCard() # => always returns true
hand.containsPair()  # => returns true has a pair
hand.containsTwoPair()  # => returns true if has two pair
hand.containsThreeOfAKind() # => returns true if has a 3 of a kind
hand.containsStraight()
hand.containsFlush()
hand.containsFullHouse()
hand.containsFourOfAKind()
hand.containsStraightFlush()
hand.containsRoyalFlush()

hand.highestRank() # => returns the highest ranking hand
```

You can read the [wikipedia article on Poker
Hands](https://en.wikipedia.org/wiki/List_of_poker_hands) to better
understand each of these ranks.

Write the tests while you're writing the methods. So start by writing
a PokerHandTest class and writing the test for
`containsHighCard`. Then write the method so that the test
passes. Keep working like this.

Here's a basic test to get you started.

```
class PokerHandTest(unittest.TestCase):
    def test_pair(self):
        hand = PokerHand(
            Card("2", "C"),
            Card("5", "S"),
            Card("J", "C"),
            Card("3", "D"),
            Card("2", "H"),
        )
        self.assertTrue(hand.containsPair())

        hand = PokerHand(
            Card("2", "C"),
            Card("5", "S"),
            Card("J", "C"),
            Card("3", "D"),
            Card("Q", "H"),
        )
        self.assertFalse(hand.containsPair())
```

While writing your code and tests, periodically run your `check`
script. At the end, your check script should be passing with no
errors.

## Submitting

Add and commit all of the new files to your branch. Push your branch
and create a pull request against the main repository. Tag me in a
comment on your pull request.