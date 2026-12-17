import re
import sys
import threading
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import quote
from http.server import ThreadingHTTPServer

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from preview_server import ALLOWED_FILES, PreviewRequestHandler

shell = (ROOT / "index.html").read_text(encoding="utf-8")
script_paths = ["/" + item for item in re.findall(r'<script\s+src="\./([^"]+)"', shell)]
missing_scripts = sorted(set(script_paths) - set(ALLOWED_FILES))
assert not missing_scripts, "Preview is missing app scripts: " + ", ".join(missing_scripts)

volumes = [
    "/lore/danmachi/volumes/main/Volumen [01] • DanMachi.md",
    "/lore/danmachi/volumes/main/Volumen [02] • DanMachi.md",
    "/lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
    "/lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
    "/lore/danmachi/volumes/main/Volumen [05] • DanMachi.md",
]
for path in volumes:
    assert path in ALLOWED_FILES, "Volume is missing from the private preview allowlist: " + path

server = ThreadingHTTPServer(("127.0.0.1", 0), PreviewRequestHandler)
thread = threading.Thread(target=server.serve_forever, daemon=True)
thread.start()
base = f"http://127.0.0.1:{server.server_port}"
try:
    for path in volumes:
        request = urllib.request.Request(base + quote(path, safe="/"), method="HEAD")
        with urllib.request.urlopen(request, timeout=5) as response:
            assert response.status == 200
            assert response.headers.get_content_type() == "text/markdown"
            assert int(response.headers.get("Content-Length", "0")) > 1_000_000
    blocked = base + quote("/lore/danmachi/volumes/main/Volumen [06] • DanMachi.md", safe="/")
    try:
        urllib.request.urlopen(blocked, timeout=5)
        raise AssertionError("A non-allowlisted volume route must remain blocked.")
    except urllib.error.HTTPError as error:
        assert error.code == 404
finally:
    server.shutdown()
    server.server_close()
    thread.join(timeout=2)

print("PASS private preview: every shell script and five exact Markdown volumes are served; unlisted volume paths remain blocked.")
