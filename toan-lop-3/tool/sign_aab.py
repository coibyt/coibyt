#!/usr/bin/env python3
"""Ký lại file .aab do GitHub Actions dựng bằng khoá tải lên ở máy nhà.

Dùng:  python tool/sign_aab.py vao.aab ra.aab
Khoá:  C:/Hiep/babelisa-khoa-ky (đổi bằng biến môi trường BABELISA_KEYS). Mật khẩu chỉ đọc từ file, không in ra.
"""
import os, subprocess, sys, zipfile

src, dst = sys.argv[1:3]
keys = os.environ.get("BABELISA_KEYS", "C:/Hiep/babelisa-khoa-ky")
props = {}
for line in open(os.path.join(keys, "keystore.properties"), encoding="utf-8"):
    if "=" in line and not line.startswith("#"):
        k, v = line.strip().split("=", 1)
        props[k.strip()] = v.strip()

# Bỏ chữ ký tạm (META-INF/*.SF, *.RSA, MANIFEST.MF), giữ nguyên mọi tệp khác.
with zipfile.ZipFile(src) as zi, zipfile.ZipFile(dst, "w") as zo:
    for it in zi.infolist():
        n = it.filename.upper()
        if n.startswith("META-INF/") and n.count("/") == 1 and n.endswith((".SF", ".RSA", ".EC", ".DSA", "MANIFEST.MF")):
            continue
        zo.writestr(it, zi.read(it), compress_type=it.compress_type)

store = props["storeFile"]
if not os.path.isabs(store):
    store = os.path.join(keys, os.path.basename(store))
env = dict(os.environ, KS=props["storePassword"], KP=props["keyPassword"])
subprocess.run(["jarsigner", "-sigalg", "SHA256withRSA", "-digestalg", "SHA-256", "-keystore", store,
                "-storepass:env", "KS", "-keypass:env", "KP", dst, props["keyAlias"]], check=True, env=env,
               stdout=subprocess.DEVNULL)
out = subprocess.run(["keytool", "-printcert", "-jarfile", dst], capture_output=True, text=True).stdout
print(next((l.strip() for l in out.splitlines() if "SHA256:" in l), "KHÔNG THẤY CHỮ KÝ"))
