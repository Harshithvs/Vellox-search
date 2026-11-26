import os
import sys

# Ensure project root and backend directory are on sys.path for Vercel serverless runtime
root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
backend_dir = os.path.join(root_dir, "backend")

for path in (root_dir, backend_dir):
    if path not in sys.path:
        sys.path.insert(0, path)

from backend.main import app
