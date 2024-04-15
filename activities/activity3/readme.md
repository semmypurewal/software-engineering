# Activity 3 -- Experimenting with SQL

This activity is designed to be completed entirely in class.

The goals with this activity are as follows:

1. Set up a docker container with a postgres tutorial
2. Get some basic experience with SQL

## Setup

Inside this directory is a Dockerfile. First, read through the
Dockerfile. What is it doing?

Now, build an image with it and tag it `postgres-tutorial:latest`.

## Run the Postgres Server

```
$ docker run --name postgres_tutorial -it postgres-tutorial:latest
```

Note, the `--name` flag gives the container an explicit name. You can
confirm it works by opening a second terminal window and listing the
running containers.

## Run the Postgres SQL Client

Next, in the new terminal window we'll run `psql` (the postgres SQL
client) on the running `postgres_tutorial` container.

```
$ docker exec -it postgres_tutorial psql -U postgres
postgres=#
```

Now let's confirm things are working. Try typing in the `\list`
command and confirm you see the `dvdrental` database.

```
postgres=# \list
```

If that works, let's change to the `dvdrental` database and run a
simple sql query to list all customer's first names.

```
postgres=# \c dvdrental
dvdrental=# select first_name from customer;
```
## Tutorial

Now we're all set up. Let's continue on with [this
tutorial](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-select/).

Ideally, you'd be able to complete the entire tutorial. If you can't,
though, make sure you get through the following sections.

- [Select](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-select/)
- [Where](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-where/)
- [Limit](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-limit/)
- [Joins](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-joins/)
- [Table Aliases](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-alias/)
- [Inner Join](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-inner-join/)
- [Insert](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-insert/)
- [Insert Multiple Rows](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-insert-multiple-rows/)

This content is fair game for the final exam!











