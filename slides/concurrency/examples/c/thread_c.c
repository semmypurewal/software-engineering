#include <pthread.h>
#include <stdio.h>

// shared global variable
int count = 0;

// shared global constant
int NUM_ITERATIONS = 100000;

// shared global lock
pthread_mutex_t lock;

void *increment_count() {
    for (int i = 0; i < NUM_ITERATIONS; i++) {
        pthread_mutex_lock(&lock);
        count++;
        pthread_mutex_unlock(&lock);
    }    
    return NULL;
}

int main() {
    pthread_t thread1;
    pthread_t thread2;

    pthread_mutex_init(&lock, NULL);
    
    pthread_create(&thread1, NULL, &increment_count, NULL);
    pthread_create(&thread2, NULL, &increment_count, NULL);

    pthread_join(thread1, NULL);
    pthread_join(thread2, NULL);
    printf("count at end of program: %d\n", count);
}
