#!/usr/bin/env python3
"""Minimal static dev server for local preview.

Serves the repository root on http://localhost:4173 without ever calling
os.getcwd(), so it runs even when spawned with an inaccessible working
directory (e.g. sandboxed preview harnesses). Usage:

    python3 _scripts/serve.py [port] [--preview]
"""
import argparse
import os
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

# Resolve the site root from this file's own path; fall back to a relative
# parent if __file__ is relative (avoids os.getcwd()-based abspath).
_here = os.path.dirname(__file__) or "."
ROOT = os.path.normpath(os.path.join(_here, ".."))

parser = argparse.ArgumentParser(description="Serve the local website on loopback.")
parser.add_argument("port", type=int, nargs="?", default=4173)
parser.add_argument("--preview", action="store_true", help="Serve only the built preview")
options = parser.parse_args()
PORT = options.port
if options.preview:
    ROOT = os.path.join(ROOT, "_preview")
    if not os.path.isfile(os.path.join(ROOT, "index.html")):
        sys.exit("Build the preview with node _scripts/build-incantations.mjs --preview first.")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def send_error(self, code, message=None, explain=None):
        # Serve the site's own 404 page for missing paths.
        if code == 404:
            try:
                with open(os.path.join(ROOT, "404.html"), "rb") as f:
                    body = f.read()
                self.send_response(404)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
                return
            except OSError:
                pass
        super().send_error(code, message=message, explain=explain)


if __name__ == "__main__":
    ThreadingHTTPServer.allow_reuse_address = True
    with ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as httpd:
        print(f"Serving {ROOT} on http://localhost:{PORT}", flush=True)
        httpd.serve_forever()
