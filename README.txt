// HATALI KOD ÖRNEĞİ - C++ Auth System - 10 Bug
#include <iostream>
#include <cstring>
#include <thread>
using namespace std;

char* secret = "12345"; // 1. Hardcoded Secret

int counter = 0; // 2. Race Condition için global

void login() {
    char username[32];
    char password[32];

    // 3. Buffer Overflow - gets yasaklı
    cout << "Username: ";
    gets(username);

    // 4. Buffer Overflow - strcpy sınır kontrolsüz
    char buffer[16];
    strcpy(buffer, username);

    // 5. Format String Vulnerability
    printf(username);

    // 6. Integer Overflow
    int len = strlen(password);
    int size = len + 10;
    char* heap = new char[size]; // size overflow olursa küçük kalır

    // 7. Use After Free
    char* data = new char[20];
    delete[] data;
    strcpy(data, "hacked"); // silindikten sonra kullanım

    // 8. Double Free
    delete[] data;
    delete[] data;

    // 9. Memory Leak - new ama delete yok
    char* leak = new char[100];
    leak[0] = 'a';

    // 10. Null Dereference + Race
    int* p = nullptr;
    counter++; // lock yok
    *p = 5; // crash
}

int main() {
    thread t1(login);
    thread t2(login);
    t1.join();
    t2.join();
    return 0;
}
