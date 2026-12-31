"""
Gera versões otimizadas (WebP) das capturas dos projetos do portfólio.

  Sites:    src/assets/Sites/**     →  src/assets/sites-web/**
  Sistemas: src/assets/Sistemas/**  →  src/assets/sistemas-web/**
  Apps:     src/assets/Apps/**      →  src/assets/apps-web/**
  Dashboards: src/assets/Dashboards/** →  src/assets/dashboards-web/**

Os arquivos originais nunca são alterados. Para cada imagem são gerados:
  <nome>.webp        — versão para visualização ampliada (até 2000px de largura)
  <nome>.thumb.webp  — miniatura para cards e galeria (até 900px de largura)
  <nome>.<L>x<A>.webp — tamanhos menores (e um maior, nas capas): o navegador baixa
                        o que combina com a tela, em vez de reduzir uma imagem grande
  <nome>.avif        — a versão ampliada em AVIF, cerca de 40% mais leve; o WebP fica
                       de reserva. Só nela: nos cards, o AVIF demora mais para ser
                       decodificado e atrapalha a rolagem.

Imagens listadas em scripts/imagens_em_revisao.json não são publicadas
(nenhuma versão web é gerada, e versões antigas são removidas).

Uso (na raiz do projeto):  py scripts/optimize_site_images.py
Rode novamente sempre que adicionar, trocar ou liberar imagens.
"""
import glob
import json
import os
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "src" / "assets"
REVIEW_FILE = ROOT / "scripts" / "imagens_em_revisao.json"

# (origem, destino, remover versões web sem original correspondente)
JOBS = [
    (ASSETS / "Sites", ASSETS / "sites-web", False),
    (ASSETS / "Sistemas", ASSETS / "sistemas-web", True),
    (ASSETS / "Apps", ASSETS / "apps-web", True),
    (ASSETS / "Dashboards", ASSETS / "dashboards-web", True),
]
# Em Dashboards, as versões "background" (com moldura) e o banner do Power BI não vão para o site
IGNORED = {"Dashboards": ("background", "powebiflamme")}
EXTS = {".png", ".jpg", ".jpeg", ".webp"}
SIZES = {"": (2000, 86), ".thumb": (900, 80)}
THUMB_W, THUMB_Q = SIZES[".thumb"]
AVIF_Q = 62
# Capas com nome diferente de "capa" (ver `coverName` em src/data/siteProjects.js)
COVERS = {"Sites/Portfólio Camila Carvalho/01"}


def extra_widths(root: str, key: str) -> tuple[int, ...]:
    """Larguras geradas além da miniatura; `key` é o caminho a partir de src/assets, sem extensão."""
    if "YouTube" in key.split("/"):
        return ()  # capas de vídeo e de playlist: a miniatura basta
    if root == "Dashboards":
        return (480, 640)
    if key.rsplit("/", 1)[-1].lower() == "capa" or key in COVERS:
        return (480, 640, 1280)
    return (480,)


def load_review() -> set[str]:
    if not REVIEW_FILE.exists():
        return set()
    data = json.loads(REVIEW_FILE.read_text(encoding="utf-8"))
    return {k.replace("\\", "/") for k in data if not k.startswith("_")}


def outputs_for(src_root: Path, out_root: Path, src: Path) -> list[Path]:
    rel = src.relative_to(src_root).with_suffix("")
    return [out_root / rel.parent / f"{rel.name}{suffix}.webp" for suffix in SIZES]


def export(img: Image.Image, dest: Path, max_w: int, quality: int) -> None:
    if img.width > max_w:
        img = img.resize((max_w, round(img.height * max_w / img.width)), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, "WEBP", quality=quality, method=6)


def load(src: Path) -> Image.Image:
    with Image.open(src) as im:
        return im.convert("RGBA" if im.mode in ("P", "LA", "RGBA") else "RGB")


def is_fresh(dest: Path, src: Path) -> bool:
    if not dest.exists():
        return False
    info = dest.stat()  # vazio: a geração anterior foi interrompida no meio
    return info.st_size > 0 and info.st_mtime >= src.stat().st_mtime


def export_variants(src: Path, folder: Path, stem: str, widths: tuple[int, ...], avif: bool) -> set[Path]:
    """Gera os tamanhos extras (e o AVIF) de uma imagem e devolve os arquivos esperados."""
    with Image.open(src) as im:
        w0, h0 = im.size
    sizes = {folder / f"{stem}.{w}x{round(h0 * w / w0)}.webp": w for w in widths if w < w0}
    expected = set(sizes)
    pending = {dest: w for dest, w in sizes.items() if not is_fresh(dest, src)}
    big = folder / f"{stem}.avif"
    if avif:
        expected.add(big)

    if pending or (avif and not is_fresh(big, src)):
        img = load(src)
        for dest, w in pending.items():
            export(img, dest, w, THUMB_Q)
        if avif and not is_fresh(big, src):
            max_w = SIZES[""][0]
            if img.width > max_w:
                img = img.resize((max_w, round(img.height * max_w / img.width)), Image.LANCZOS)
            img.save(big, "AVIF", quality=AVIF_Q, speed=6, max_threads=1)

    # a imagem mudou de proporção: os tamanhos antigos têm outro nome
    for old in folder.glob(glob.escape(stem) + ".*x*.webp"):
        if old not in expected:
            old.unlink()
    return expected


def discard(folder: Path, stem: str) -> None:
    """Remove todas as versões web de uma imagem."""
    for pattern in (".webp", ".*.webp", ".avif"):
        for old in folder.glob(glob.escape(stem) + pattern):
            old.unlink()


def main() -> None:
    review = load_review()

    with ProcessPoolExecutor(max_workers=max(1, (os.cpu_count() or 2) // 4)) as pool:
        for src_root, out_root, prune in JOBS:
            name = src_root.name
            tasks = []

            if not src_root.exists():
                # Sem os originais nesta máquina: os tamanhos extras saem da versão web grande
                if name == "Dashboards" and out_root.exists():
                    for web in sorted(out_root.glob("*.webp")):
                        if "." in web.stem:
                            continue  # miniaturas e tamanhos extras
                        widths = extra_widths(name, f"{name}/{web.stem}")
                        tasks.append(pool.submit(export_variants, web, out_root, web.stem, widths, False))
                    for task in tasks:
                        task.result()
                    print(f"{name}: {len(tasks)} (a partir das versões web)")
                continue

            published, held = 0, 0
            expected: set[Path] = set()

            for src in sorted(src_root.rglob("*")):
                if src.suffix.lower() not in EXTS or not src.is_file():
                    continue
                if any(word in src.stem.lower() for word in IGNORED.get(name, ())):
                    continue
                key = src.relative_to(ASSETS).as_posix()
                folder = out_root / src.relative_to(src_root).parent

                if key in review:
                    held += 1
                    discard(folder, src.stem)
                    continue

                dests = outputs_for(src_root, out_root, src)
                expected.update(dests)
                pending = [(d, size) for d, size in zip(dests, SIZES.values()) if not is_fresh(d, src)]
                if pending:
                    img = load(src)
                    for dest, (max_w, q) in pending:
                        export(img, dest, max_w, q)
                widths = extra_widths(name, key.rsplit(".", 1)[0])
                zoomable = name != "Dashboards" and bool(widths)  # abre na visualização ampliada
                tasks.append(pool.submit(export_variants, src, folder, src.stem, widths, zoomable))
                published += 1

            for task in tasks:
                expected |= task.result()

            if prune and out_root.exists():
                for old in [*out_root.rglob("*.webp"), *out_root.rglob("*.avif")]:
                    if old not in expected:
                        old.unlink()

            print(f"{name}: {published} publicadas, {held} em revisão")


if __name__ == "__main__":
    main()
