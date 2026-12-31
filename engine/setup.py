"""One-time install on this PC: Python packages (in engine/.venv), the drawing package, and the voice files (about 340 MB)."""
import hashlib, os, shutil, subprocess, sys, urllib.request, venv
from pathlib import Path
here = Path(__file__).resolve().parent; os.chdir(here)
for tool in ("node", "npm", "ffmpeg", "ffprobe"):
    if not shutil.which(tool): sys.exit(f"ERROR: {tool} was not found on this PC")
py = here / ".venv" / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
if not py.exists(): print("Making a private Python folder..."); venv.create(here / ".venv", with_pip=True)
print("Installing packages..."); subprocess.run([str(py), "-m", "pip", "install", "-q", "-r", "requirements.txt"], check=True)
subprocess.run([shutil.which("npm"), "install", "--no-fund", "--no-audit"], check=True)
BASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
(here / "models").mkdir(exist_ok=True)
for name, want in (("kokoro-v1.0.onnx", "7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5"), ("voices-v1.0.bin", "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d")):
    f = here / "models" / name
    ok = lambda: f.exists() and hashlib.file_digest(open(f, "rb"), "sha256").hexdigest() == want
    if ok(): continue
    print(f"Downloading {name}..."); urllib.request.urlretrieve(BASE + name, f)
    if not ok(): f.unlink(); sys.exit(f"ERROR: {name} did not download correctly. Run this again.")
print("Testing..."); subprocess.run([str(py), "-c", "import kokoro_onnx, soundfile, scipy"], check=True); subprocess.run([shutil.which("node"), "render.js", "../episodes/ep001", "sheet", "0,10,20"], check=True)
print("\nREADY. The reel maker works on this PC.")
