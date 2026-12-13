#!/usr/bin/env python3
"""Chạy thử bản release trên máy ảo, TẮT MẠNG: mở app, bấm theo chữ trên màn hình, chụp ảnh, kiểm tra không văng."""
import os, re, subprocess, sys, time
import xml.etree.ElementTree as ET

P = "com.babelisa.toanlop3"
os.makedirs("smoke", exist_ok=True)
log = open("smoke/cac-buoc.txt", "w", encoding="utf-8")


START = time.time()


def sh(*a, t=40):
    """Chạy adb, không bao giờ chờ quá t giây (uiautomator hay treo khi màn hình đang chuyển động)."""
    if time.time() - START > 1500:
        note("HẾT GIỜ: dừng ở đây")
        sys.exit(0)
    try:
        return subprocess.run(["adb", *a], capture_output=True, timeout=t)
    except subprocess.TimeoutExpired:
        note(f"  (quá {t}s: {' '.join(a)[:60]})")
        return subprocess.CompletedProcess(a, 1, b"", b"")


def note(s):
    print(s, flush=True)
    log.write(s + "\n")
    log.flush()


DEAD = [0]


def dead():
    DEAD[0] += 1
    if DEAD[0] >= 4:
        note("MÁY ẢO TREO HẲN: dừng ở đây")
        os._exit(0)


def health():
    """Máy ảo còn trả lời không, app dùng bao nhiêu bộ nhớ."""
    if sh("shell", "echo", "ok", t=15).stdout.strip() != b"ok":
        if not os.path.exists("smoke/may-chu.txt"):
            top = subprocess.run("top -b -n1 | head -15; ls -t /tmp/android-*/emu* 2>/dev/null; dmesg 2>/dev/null | tail -5", shell=True, capture_output=True)
            open("smoke/may-chu.txt", "wb").write(top.stdout)
        dead()
        return "MÁY ẢO KHÔNG TRẢ LỜI"
    pid = sh("shell", "pidof", P, t=15).stdout.decode().strip()
    if not pid:
        return "app không chạy"
    rss = sh("shell", "cat", f"/proc/{pid.split()[0]}/status", t=15).stdout.decode()
    free = sh("shell", "cat", "/proc/meminfo", t=15).stdout.decode()
    a = re.search(r"VmRSS:\s*(\d+)", rss)
    b = re.search(r"MemAvailable:\s*(\d+)", free)
    return f"app {int(a[1]) // 1024 if a else '?'} MB, máy còn {int(b[1]) // 1024 if b else '?'} MB"


def nodes():
    sh("shell", "rm -f /sdcard/u.xml; timeout 20 uiautomator dump /sdcard/u.xml", t=30)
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
    note(f"[{k:02d}-{name}] ({health()}) " + " | ".join(n[0][:60] for n in nodes()[:14]))


def tap(text, wait=5, scrolls=6):
    for _ in range(scrolls):
        hit = [n for n in nodes() if text.lower() in n[0].lower()]
        hit = [n for n in hit if 150 < n[2] < BOTTOM]
        # Ưu tiên đúng nguyên chữ của nút, rồi mới tới câu có chứa chữ đó (lời cô giáo).
        hit = [n for n in hit if n[0].lower() == text.lower()] or [n for n in hit if n[0].lower().startswith(text.lower())]
        if hit:
            n = min(hit, key=lambda n: n[3])
            sh("shell", "input", "tap", str(n[1]), str(n[2]))
            time.sleep(wait)
            note(f"  bấm: {n[0][:60]}  ({health()})")
            return True
        sh("shell", "input", "swipe", "540", "1700", "540", "800", "400")
        time.sleep(1.5)
    note(f"  KHÔNG THẤY: {text}  ({health()})")
    shot("khong-thay")
    return False


def back():
    sh("shell", "input", "keyevent", "4")
    time.sleep(3)


def alive():
    return bool(sh("shell", "pidof", P).stdout.strip())


r = sh("install", "build/app/outputs/flutter-apk/app-release.apk", t=300)
note(r.stdout.decode() + r.stderr.decode())
sh("shell", "cmd", "connectivity", "airplane-mode", "enable")
sh("logcat", "-G", "8M")
sh("logcat", "-c")
live = subprocess.Popen(["adb", "logcat", "-v", "time"], stdout=open("smoke/logcat-day-du.txt", "wb"), stderr=subprocess.DEVNULL)
note(sh("shell", "am", "start", "-W", "-n", f"{P}/vn.ongvang.toan_lop_3.MainActivity").stdout.decode())
size = re.findall(r"(\d+)x(\d+)", sh("shell", "wm", "size").stdout.decode())
BOTTOM = int(size[-1][1]) - 150 if size else 2100
time.sleep(3)
if any("responding" in n[0] for n in nodes()):  # trình khởi chạy của máy ảo chậm, không phải app
    tap("Wait", scrolls=1)
shot("mo-app")
time.sleep(12)
shot("trang-chu")


def restart():
    sh("shell", "am", "force-stop", P)
    sh("shell", "am", "start", "-W", "-n", f"{P}/vn.ongvang.toan_lop_3.MainActivity")
    time.sleep(9)


def lesson():
    return tap("Học bài") and tap("4 / Phép nhân, phép chia trong phạm vi 100") and tap("1 / Nhân số có hai chữ số với số có một chữ số")


if lesson():
    if tap("Luyện tập", wait=7):
        shot("luyen-tap")
        tap("6", scrolls=1, wait=1)
        tap("3", scrolls=1, wait=1)
        tap("Kiểm tra", scrolls=1, wait=3)
        shot("cham-bai")
restart()
if lesson() and tap("Video bài giảng", wait=12):
    shot("video")
restart()
if tap("Kiểm tra năng lực", wait=6):
    shot("gameshow")
restart()
if tap("Luyện thi", wait=6):
    shot("luyen-thi")
restart()
if tap("Dành cho bố mẹ", scrolls=1):
    q = next((m for n in nodes() for m in [re.search(r"(\d+)\s*[×x]\s*(\d+)", n[0])] if m), None)
    if q:
        for d in str(int(q[1]) * int(q[2])):
            tap(d, scrolls=1, wait=1)
        shot("tra-loi-cong")
        tap("Vào", scrolls=1)
        shot("khu-phu-huynh")
        if tap("Xem chính sách", scrolls=12):
            shot("chinh-sach")
ok = alive()
note("SỐNG" if ok else "ĐÃ VĂNG")
live.kill()
lc = open("smoke/logcat-day-du.txt", encoding="utf-8", errors="replace").read().splitlines()
keep = [l for l in lc if re.search(r"flutter|FATAL|E/AndroidRuntime|ANR in|lowmemorykiller|am_kill|has died|DEBUG   |Watchdog", l)]
open("smoke/logcat.txt", "w", encoding="utf-8").write("\n".join(keep[-300:]))
sys.exit(0)
