#include <stdio.h>
#include <unistd.h>

int main() {
    // get the process id of the running process
    int my_pid = getpid();
    printf("hello from process %d\n", my_pid);

    // copy this process to a new process
    int pid = fork();

    // in the child process, the pid is 0,
    // in the parent it's my_pid
    if (pid == 0) {
        // do stuff in child process
        printf("hello from the child process %d\n", getpid());
    } else {
        // do stuff in parent process
        printf("hello again from the parent process %d\n", getpid());
    }
}
