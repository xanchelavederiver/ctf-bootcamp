@@ 12
def derive_key(seconds: int) -> bytes:
    return hashlib.sha256(str(seconds).encode()).digest()


def encrypt(path_in: str, path_out: str, seconds: int | None = None) -> None:
    seconds = int(time.time()) if seconds is None else seconds
    key = derive_key(seconds)
    iv = hashlib.md5(str(seconds).encode()).digest()
    data = open(path_in, "rb").read()
    cipher = AES.new(key, AES.MODE_CBC, iv)
    enc = cipher.encrypt(pad(data, AES.block_size))
    open(path_out, "wb").write(iv + enc)
