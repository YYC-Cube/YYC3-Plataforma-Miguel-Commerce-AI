from pathlib import Path
import os
import shutil
import subprocess
import tempfile
import zipfile

root = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory(prefix="miguel-export-") as temp:
    project = Path(temp) / "miguel-commerce-ai"
    shutil.copytree(root / "next-export", project)
    for name in ("App.tsx", "index.css"):
        shutil.copy2(root / "src" / name, project / "src" / name)
    for directory in ("lib", "components"):
        shutil.copytree(root / "src" / directory, project / "src" / directory)
    env = {**os.environ, "NEXT_TELEMETRY_DISABLED": "1"}
    env.pop("NODE_ENV", None)
    subprocess.run(["npm", "install", "--no-audit", "--no-fund"], cwd=project, env=env, check=True)
    subprocess.run(["npm", "run", "build"], cwd=project, env=env, check=True)
    destination = root / "public" / "miguel-commerce-ai.zip"
    destination.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(destination, "w", zipfile.ZIP_DEFLATED) as archive:
        for path in sorted(project.rglob("*")):
            relative = path.relative_to(project)
            if path.is_file() and not {".next", "node_modules"}.intersection(relative.parts) and path.suffix != ".tsbuildinfo":
                archive.write(path, Path(project.name) / relative)
    with zipfile.ZipFile(destination) as archive:
        assert archive.testzip() is None
        assert f"{project.name}/package-lock.json" in archive.namelist()
    print(f"ZIP validado: {destination.relative_to(root)}")
