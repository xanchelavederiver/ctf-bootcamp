@@ 10
void win(void) {
    const char *flag = getenv("PWN_FLAG_1");
    if (!flag) flag = "BootCTF{PWN_FLAG_1_not_set}";
    write(1, "Турникет открыт. Пропуск: ", 27);
    write(1, flag, strlen(flag));
    write(1, "\n", 1);
    fflush(stdout);
}
@@ 19
void check(void) {
    char buf[64];
    puts("Поднесите пропуск к турникету:");
    fflush(stdout);
    read(0, buf, 256);
    puts("Пропуск не распознан. Доступ запрещён.");
    fflush(stdout);
}
