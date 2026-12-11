"""Refresh the public CV views and PDFs from a built jlmayorga-cv checkout."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory

import yaml

SITE = Path(__file__).resolve().parents[1]
EDITIONS = {"engineering": "Fullstack", "research": "Robotics_Electronics"}


def export(source):
    profile = yaml.safe_load((source / "career_data/data/master_profile.yaml").read_text(encoding="utf-8"))
    person = profile["identity"]
    public = {"name": person["full_name"], "email": person["professional_email"], "views": {}}
    with TemporaryDirectory() as scratch:
        stage = Path(scratch)
        for view, edition in EDITIONS.items():
            stem = f"Jorge_Mayorga_{edition}_ATS"
            manifest = json.loads((source / f"dist/reports/{edition.lower()}/selection_manifest.json").read_text(encoding="utf-8"))
            selected = set(manifest["selected_ids"])
            public["views"][view] = {
                "summary": manifest["content_units"][0],
                "roles": [
                    {"employer": x["employer"], "title": x["title"], "start": x["start"], "end": x["end"],
                     "scope": x["public_employment_type"]}
                    for x in profile["experience"] if x["id"] in selected
                ],
                "education": [
                    {"degree": x["degree"], "institution": x["institution"],
                     "year": str(x["end"]) if x["status"] == "completed" else "In progress"}
                    for x in profile["education"] if x["id"] in selected
                ],
            }
            tex = (source / f"dist/tex/{stem}.tex").read_text(encoding="utf-8")
            # Keep the publisher's reviewed ATS layout, with only professional email on the public web.
            phone_field = " | " + person["phone"]
            if tex.count(phone_field) != 1:
                raise ValueError(f"Review the contact block in {stem}")
            (stage / f"{view}.tex").write_text(tex.replace(phone_field, ""), encoding="utf-8")
            for _ in range(2):
                run = subprocess.run(["lualatex", "-halt-on-error", "-interaction=batchmode", f"{view}.tex"],
                                     cwd=stage, capture_output=True)
                if run.returncode:
                    raise RuntimeError((stage / f"{view}.log").read_text(errors="replace")[-1800:])
        dest = SITE / "public/cv"
        dest.mkdir(exist_ok=True)
        for view in EDITIONS:
            shutil.copyfile(stage / f"{view}.pdf", dest / f"{view}.pdf")
        (SITE / "src/data/public-cv.json").write_text(
            json.dumps(public, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cv_repo", type=Path)
    export(parser.parse_args().cv_repo)
