#include <pthread.h>
#include <stdio.h>

// shared global variable
int count = 0;

// shared global constant
int NUM_ITERATIONS = 10000;

void *increment_count() {
    for (int i = 0; i < NUM_ITERATIONS; i++) {
        count++;
    }
    return NULL;
}

int main() {
    increment_count();
    printf("count at end of program: %d\n", count);
}
