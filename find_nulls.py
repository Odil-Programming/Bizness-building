import os

for root, dirs, files in os.walk("."):
    if ".git" in root or ".venv" in root:
        continue
    for file in files:
        if file.endswith(".py"):
            path = os.path.join(root, file)
            try:
                with open(path, 'rb') as f:
                    content = f.read()
                    if b'\x00' in content:
                        print(f"FOUND NULL BYTES: {path}")
            except Exception as e:
                print(f"Error reading {path}: {e}")
