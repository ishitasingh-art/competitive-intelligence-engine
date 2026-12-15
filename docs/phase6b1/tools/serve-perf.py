"""Local gzip-only static review server; no backend or application endpoints."""
import argparse
import gzip
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('directory')
parser.add_argument('port', type=int)
args = parser.parse_args()


class StaticReview(SimpleHTTPRequestHandler):
    def __init__(self, *values, **kwargs):
        super().__init__(*values, directory=args.directory, **kwargs)

    def do_GET(self):
        target = Path(self.translate_path(self.path))
        if target.is_dir():
            target = target / 'index.html'
        if not target.is_file():
            self.send_error(404)
            return
        data = target.read_bytes()
        compressed = 'gzip' in self.headers.get('Accept-Encoding', '')
        if compressed:
            data = gzip.compress(data, compresslevel=9)
        self.send_response(200)
        self.send_header('Content-Type', self.guess_type(str(target)))
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        if compressed:
            self.send_header('Content-Encoding', 'gzip')
        self.end_headers()
        self.wfile.write(data)


ThreadingHTTPServer(('127.0.0.1', args.port), StaticReview).serve_forever()
