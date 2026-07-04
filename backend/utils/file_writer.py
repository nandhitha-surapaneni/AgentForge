import os

def save_file(path, content):
    dir_name = os.path.dirname(path)

    if dir_name:
        os.makedirs(dir_name, exist_ok=True)

    with open(path, "w", encoding="utf-8") as f:
        f.write(content)