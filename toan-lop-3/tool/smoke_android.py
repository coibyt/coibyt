#!/usr/bin/env python3
"""Chạy thử bản release trên máy ảo, TẮT MẠNG: mở app, bấm theo chữ trên màn hình, chụp ảnh, kiểm tra không văng."""
import os, re, subprocess, sys, time
import xml.etree.ElementTree as ET

P = "com.babelisa.toanlop3"
os.makedirs("smoke", exist_ok=True)
log = open("smoke/cac-buoc.txt", "w", encoding="utf-8")


def sh(*a, **k):
    return subprocess.run(["adb", *a], capture_output=True, **k)


def note(s):
    print(s, flush=True)
    log.write(s + "\n")
    log.flush()


def nodes():
    sh("shell", "uiautomator", "dump", "/sdcard/u.xml")
    raw = sh("exec-out", "cat", "/sdcard/u.xml").stdout.decode("utf-8", "replace")
    try:
        root = ET.fromstring(raw)
    except ET.ParseError:
        return []
    out = []
    for n in root.iter("node"):
        t = (n.get("content-desc") or "") + " " + (n.get("text") or "")
        m = re.findall(r"\d+", n.get("bounds") or "")
        if t.strip() and len(m) == 4:
            x1, y1, x2, y2 = map(int, m)
            out.append((t.strip().replace("\n", " / "), (x1 + x2) // 2, (y1 + y2) // 2, (x2 - x1) * (y2 - y1)))
    return out


k = 0


def shot(name):
    global k
    k += 1
    with open(f"smoke/{k:02d}-{name}.png", "wb") as f:
        f.write(sh("exec-out", "screencap", "-p").stdout)
    note(f"[{k:02d}-{name}] " + " | ".join(n[0][:60] for n in nodes()[:14]))


def tap(text, wait=5, scrolls=6):
    for _ in range(scrolls):
        hit = [n for n in nodes() if text.lower() in n[0].lower()]
        hit = [n for n in hit if 150 < n[2] < 2200]
        if hit:
            n = min(hit, key=lambda n: n[3])
            sh("shell", "input", "tap", str(n[1]), str(n[2]))
            note(f"  bấm: {n[0][:60]}")
            time.sleep(wait)
            return True
        sh("shell", "input", "swipe", "540", "1700", "540", "800", "400")
        time.sleep(1.5)
    note(f"  KHÔNG THẤY: {text}")
    return False


def back():
    sh("shell", "input", "keyevent", "4")
    time.sleep(3)


def alive():
    return bool(sh("shell", "pidof", P).stdout.strip())


r = sh("install", "build/app/outputs/flutter-apk/app-release.apk")
note(r.stdout.decode() + r.stderr.decode())
sh("shell", "cmd", "connectivity", "airplane-mode", "enable")
sh("logcat", "-c")
note(sh("shell", "am", "start", "-W", "-n", f"{P}/vn.ongvang.toan_lop_3.MainActivity").stdout.decode())
time.sleep(3)
shot("mo-app")
time.sleep(12)
shot("trang-chu")
if tap("Học bài"):
    shot("chu-de")
    if tap("Phép nhân, phép chia trong phạm vi 100") or tap("Ôn tập"):
        shot("bai-hoc")
        if tap("Nhân số có hai chữ số"):
            shot("mo-bai")
            if tap("Luyện tập", wait=7):
                shot("luyen-tap")
sh("shell", "am", "force-stop", P)
sh("shell", "am", "start", "-W", "-n", f"{P}/vn.ongvang.toan_lop_3.MainActivity")
time.sleep(9)
shot("mo-lai")
if tap("Dành cho bố mẹ", scrolls=1):
    shot("cong-phu-huynh")
    q = next((re.search(r"(\d+)\s*[×x]\s*(\d+)", n[0]) for n in nodes() if re.search(r"\d+\s*[×x]\s*\d+", n[0])), None)
    if q:
        sh("shell", "input", "text", str(int(q[1]) * int(q[2])))
        time.sleep(1)
        shot("tra-loi-cong")
        tap("Vào", scrolls=1)
        shot("khu-phu-huynh")
        if tap("Xem chính sách", scrolls=10):
            shot("chinh-sach")
ok = alive()
note("SỐNG" if ok else "ĐÃ VĂNG")
lc = sh("logcat", "-d").stdout.decode("utf-8", "replace").splitlines()
keep = [l for l in lc if re.search(r"flutter|FATAL|E AndroidRuntime|ANR in", l)]
open("smoke/logcat.txt", "w", encoding="utf-8").write("\n".join(keep[-300:]))
sys.exit(0)
