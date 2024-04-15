# Readings

## Week of April 15

This week we're going to talk about stateful applications. What does
it mean for an application to be stateful? It means that information
persists beyond a single session. All of the interesting applications
you use are stateful applications.

In practice, a stateful application typically involves a database or
data store of some sort. So we'll spend this week talking about
databases at a high level.

In lieu of reading this week, we have an [in-class
activity](./activities/activity3) that uses [a
tutorial](https://www.postgresqltutorial.com/). You should spend your
reading time this week reading through as much of the tutorial as
possible, and we will actually do some of it in class via Docker.

In addition, please have a conversation about databases with Chat GPT
this week. Here are some questions that you probably want to ask.

- What is a database? What are some popular databases? What are their
  trade-offs?
- What is a relational database? What is a NoSQL database and how is
  it different from a relational database? Are there trade-offs
  between the two?
- Should we write raw SQL in an application? What are the trade-offs
  to doing that? What are the alternatives?
- What is an object-relational mapper?

## Week of April 8

This week, we're going to start back-end development. Since the React
documentary seemed like a hit, this week we'll watch a Node.js
documentary by the same folks.

[Node.js: The Documentary | An origin story](https://youtu.be/LB8KwiiUGy0?si=HCdkcFEiIPlGt79l)

Please watch this by Thursday. There will be a quiz. :)

Our topic on Tuesday will be Concurrency. If all goes well on
Thursday, we'll start talking about stateful applications.

## Week of March 25

This week, we're going to continue talking about front-end
development. Instead of readings this week, we'll watch a documentary
about how React was created. The documentary is a little over an hour
and is actually quite good!

[How A Small Team of Developers Created React at Facebook](https://youtu.be/8pDqJVdNa44?si=VQofcNGnKqTY-fMX)

## Week of March 18

We'll have a light reading load this week to give you time to work on
Project 2.

This week we'll start talking about the challenges associated with
front-end development. The goal is to understand, at a high-level, the
following technologies:

1) [HTML](https://en.wikipedia.org/wiki/HTML) & [CSS](https://en.wikipedia.org/wiki/CSS)
2) [JavaScript](https://en.wikipedia.org/wiki/JavaScript) and the [DOM](https://en.wikipedia.org/wiki/Document_Object_Model)
3) [React.js](https://en.wikipedia.org/wiki/React_(software))

Before class on Thursday, have a conversation with [Chat
GPT](https://chat.openai.com) about Unix. This should be a
_conversation_, not just a list of questions and answers. Ask
follow-up questions and ask for clarifications. At the end of this
conversation You should know the answers to the following:
  - What is front-end engineering? What is UI Engineering?
  - When did it become a distince subdiscipline of computer programming?
  - What are some common technologies used in front-end engineering?
  - What's the best way to get a job in UI Engineering?
  - Is UI Engineering easier than other forms of engineering?

## Week of February 26

This week we'll be continuing the themes started last week by
discussing Continuous Integration, and we'll be doing [a lab on testing
and static analysis](labs/lab5).

There's a light reading load this week so that you can catch up on
reading from the previous weeks. The midterm exam is next week.

* Software Engineering at Google
  - [Chapter 23: Continuous Integration](https://abseil.io/resources/swe-book/html/ch23.html)

## Week of February 19

This week our topic is "Testing and Code Quality." We're back on a lab
schedule this week, and [Lab 4](/labs/lab4) is on Docker and Poetry.

Also, don't forget [Project 1](/projects/project1) is due on Tuesday at 5:00PM.

We'll read two chapters out of the Software Engineering at Google Book.

* Software Engineering at Google
  - [Chapter 16: Testing](https://abseil.io/resources/swe-book/html/ch11.html)
  - [Chapter 20: Static Analysis](https://abseil.io/resources/swe-book/html/ch20.html)

## Week of February 12

This week our topic is "Dependency Management." Like last week, there
are no labs assigned since you should still be working on Project 1.

* Software Engineering at Google
  - [Chapter 21: Dependency Management](https://abseil.io/resources/swe-book/html/ch21.html)

* Read about [NPM's left-pad
  debacle](https://qz.com/646467/how-one-programmer-broke-the-internet-by-deleting-a-tiny-piece-of-code)
  from 2016.

* Read about [NPM's "everything"
  debacle](https://socket.dev/blog/when-everything-becomes-too-much)
  from earlier this year.

* Read Havoc Pennington's blog post from 2017 [outlining the problems
  with non-exact dependency
  resolution](https://blog.ometer.com/2017/01/10/dear-package-managers-dependency-resolution-results-should-be-in-version-control/).

* Read [Facebook's blog post upon the release of
  `yarn`](https://engineering.fb.com/2016/10/11/web/yarn-a-new-package-manager-for-javascript/). How
  did Facebook solve some of the problems in the readings above?

## Week of February 5

This week our topic is "Everything-as-Code."  Readings are a bit light
because I'm hoping you'll spend your outside-of-class time getting
started on [Project 1](projects/project1/readme.md).

* Watch Seth Vargo's [Everything as
  Code](https://youtu.be/HcmPi7-IVQo) talk. You can also read the
  transcript
  [here](https://www.hashicorp.com/resources/everything-as-code-the-future-of-ops-tools).

* Read the [Wikipedia Article on
  Docker](https://en.wikipedia.org/wiki/Docker_(software)).

* Optionally, there's a great online [Docker
  Tutorial](https://www.docker.com/101-tutorial/) that you can work
  through. This is the one where you run the following command:

```
$ docker run -dp 80:80 docker/getting-started
```

Then you can open [localhost](http://localhost) in your browser to
complete the tutorial.

## Week of January 29

This week we're going to talk about version control, specifically Git!

* Software Engineering at Google
  - [Chapter 16: Version Control and Branch Management](https://abseil.io/resources/swe-book/html/ch16.html)

* Read the [History](https://en.wikipedia.org/wiki/Git#History)
  section of the Wikipedia article on Git (including all subsections:
  Naming, Characteristics, Data Structures, and References).

* After you get through the lab, read the following sections of the [Pro Git](https://git-scm.com/book/en/v2) book:
  - Chapter 2, sections 1, 2, 3, 4, 5
  - Chapter 3, sections 1, 2, 3, 6


## Week of January 22

This week we're going to talk about developer environments, and why a
Unix environment is so popular among developers.

* Have a conversation with [Chat GPT](https://chat.openai.com) about
  Unix. This should be a _conversation_, not just a list of questions
  and answers. Ask follow-up questions and ask for clarifications. At
  the end of this conversation You should know the answers to the
  following:
    - What is Unix? How is it different from Linux?
    - What makes an operating system a Unix Operating System?
    - What are some examples of Unixes?
    - What is WSL? Historically, what has been Microsoft's relationship with Unix?
    - Why is Unix a popular environment for software developers?
    - In what industries/spaces is Unix more popular? Is Windows ever a more common development platform?
    - Is MacOS a Unix Operating System? What's the history there?

* Watch [this video](https://www.youtube.com/watch?v=H2gvHxC9gFY) on
  VS Code. Enjoy it and try not to cringe too much.

* Watch [this video](https://www.youtube.com/watch?v=D4YTJ2W5q4Y) on
  Vim.

* Find two more videos of your choice relating to setting up your
  developer environment. Consider the following topics:
    - VS Code
    - Bash Scripting
    - Linux
    - Mechanical Keyboards

## Week of January 15th

This week we're going to talk about our class and Software Engineering in general.

* Class Stuff
  - [slides](slides/intro/slides.md)
  - [syllabus](readme.md)
  - [schedule](schedule.md)

* Software Engineering at Google
  - [Preface](https://abseil.io/resources/swe-book/html/pr01.html)
  - [Chapter 1: What is Software Engineering](https://abseil.io/resources/swe-book/html/ch01.html)
