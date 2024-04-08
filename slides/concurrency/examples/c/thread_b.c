#include <pthread.h>
#include <stdio.h>

// shared global variable
int count = 0;

// shared global constant
int NUM_ITERATIONS = 100000;

void *increment_count() {
    for (int i = 0; i < NUM_ITERATIONS; i++) {
        count++;
    }    
    return NULL;
}

int main() {
    pthread_t thread1;
    pthread_t thread2;
    
    pthread_create(&thread1, NULL, &increment_count, NULL);
    pthread_create(&thread2, NULL, &increment_count, NULL);

    pthread_join(thread1, NULL);
    pthread_join(thread2, NULL);
    printf("count at end of program: %d\n", count);
}
