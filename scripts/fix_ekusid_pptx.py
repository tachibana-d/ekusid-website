from __future__ import annotations

import shutil
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path


def patch_slide20(source: Path, destination: Path) -> None:
    with zipfile.ZipFile(source, "r") as zin, zipfile.ZipFile(
        destination, "w", compression=zipfile.ZIP_DEFLATED
    ) as zout:
        for info in zin.infolist():
            data = zin.read(info.filename)
            if info.filename == "ppt/slides/slide20.xml":
                ns = {
                    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
                    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
                }
                for prefix, uri in ns.items():
                    ET.register_namespace(prefix, uri)
                root = ET.fromstring(data)
                shapes = root.findall(".//p:sp", ns)
                # Shape 11 is the Japan Finance Corp amount. Keep the
                # original formatting and only correct the unit.
                amount_texts = shapes[11].findall(".//a:t", ns)
                for node in reversed(amount_texts):
                    if node.text:
                        node.text = "万円"
                        break
                # Shape 17 contained three overlapping pale note fragments.
                note_texts = shapes[17].findall(".//a:t", ns)
                first = True
                for node in note_texts:
                    if node.text:
                        node.text = "今回は利用しない" if first else ""
                        first = False
                data = ET.tostring(root, encoding="utf-8", xml_declaration=True)
            zout.writestr(info, data)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit("usage: fix_ekusid_pptx.py INPUT.pptx OUTPUT.pptx")
    patch_slide20(Path(sys.argv[1]), Path(sys.argv[2]))
