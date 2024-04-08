#include <stdio.h>
#include <unistd.h>

int main() {
    // get the process id of the running process
    int my_pid = getpid();
    printf("hello from process %d\n", my_pid);
}
