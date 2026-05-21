"""
convert_stills.py
─────────────────
Convierte stills exportados desde DaVinci Resolve (Rec.709 gamma 2.4,
sin perfil ICC embebido) a sRGB correcto para display web.

Produce dos versiones:
  - web/    → 2560px ancho, WebP calidad 92  (para galería en página)
  - full/   → 4096px original, JPEG corregido (para lightbox al hacer click)

Uso:
  python3 convert_stills.py <carpeta_de_entrada> <carpeta_de_salida>

Ejemplo:
  python3 convert_stills.py /mnt/EXT1/PORTFOLIO/01_Sin_Remedio/frames \
                            assets/projects/sin-remedio-lego-skillz-x-fianru-x-dj-destroy/fotos
"""

import sys
import os
from pathlib import Path

import numpy as np
from PIL import Image
import colour

# ── Parámetros ────────────────────────────────────────────────────────────────
WEB_WIDTH    = 2560       # ancho máximo para versión web (galería)
WEB_QUALITY  = 92        # calidad WebP
FULL_QUALITY = 95        # calidad JPEG versión full (lightbox)
EXTENSIONS   = {'.jpg', '.jpeg', '.png', '.tif', '.tiff'}

# ICC profile sRGB embebido desde Pillow
def get_srgb_icc():
    """Devuelve el perfil ICC sRGB estándar (IEC 61966-2-1)."""
    import io
    # Pillow tiene el perfil sRGB incorporado en ImageCms
    from PIL import ImageCms
    srgb_profile = ImageCms.createProfile('sRGB')
    buf = io.BytesIO()
    ImageCms.ImageCmsProfile(srgb_profile).tobytes()
    return ImageCms.ImageCmsProfile(srgb_profile).tobytes()


def rec709_to_srgb(data_uint8: np.ndarray) -> np.ndarray:
    """
    data_uint8: array uint8 [0-255] con valores en Rec.709 gamma 2.4
    Retorna: array uint8 [0-255] en sRGB, listo para browser.

    Pipeline:
      1. Normalizar a float [0, 1]
      2. Aplicar EOTF BT.1886 (gamma 2.4) → linear light
      3. Aplicar OETF sRGB → sRGB encoded
      4. Volver a uint8
    """
    # 1. Normalizar
    encoded = data_uint8.astype(np.float32) / 255.0

    # 2. Rec.709 / BT.1886 → linear (EOTF)
    #    colour.models.eotf_BT1886 espera valores en [0,1]
    linear = colour.models.eotf_BT1886(encoded)

    # 3. linear → sRGB encoding (IEC 61966-2-1 OETF)
    srgb_encoded = np.where(
        linear <= 0.0031308,
        12.92 * linear,
        1.055 * np.power(np.maximum(linear, 0.0), 1.0 / 2.4) - 0.055
    )

    # 4. Clamp y uint8
    srgb_clipped = np.clip(srgb_encoded, 0.0, 1.0)
    return (srgb_clipped * 255.0 + 0.5).astype(np.uint8)


def resize_to_width(img: Image.Image, max_width: int) -> Image.Image:
    if img.width <= max_width:
        return img
    ratio  = max_width / img.width
    height = round(img.height * ratio)
    return img.resize((max_width, height), Image.LANCZOS)


def process_folder(src_folder: Path, dst_folder: Path):
    files = sorted([f for f in src_folder.iterdir()
                    if f.suffix.lower() in EXTENSIONS])

    if not files:
        print(f"No se encontraron imágenes en {src_folder}")
        return

    web_dir  = dst_folder / 'web'
    full_dir = dst_folder / 'full'
    web_dir.mkdir(parents=True, exist_ok=True)
    full_dir.mkdir(parents=True, exist_ok=True)

    srgb_icc = get_srgb_icc()

    for i, src in enumerate(files, 1):
        print(f"[{i}/{len(files)}] {src.name} ...", end=' ', flush=True)

        img = Image.open(src).convert('RGB')
        data = np.array(img)

        # Corrección gamma Rec.709 → sRGB
        corrected = rec709_to_srgb(data)
        img_corrected = Image.fromarray(corrected, 'RGB')

        # ── Versión FULL (lightbox) ───────────────────────────────
        full_name = src.stem + '.jpg'
        img_corrected.save(
            full_dir / full_name,
            format='JPEG',
            quality=FULL_QUALITY,
            subsampling=0,           # chroma subsampling 4:4:4 → máxima calidad
            icc_profile=srgb_icc
        )

        # ── Versión WEB (galería) ─────────────────────────────────
        img_web = resize_to_width(img_corrected, WEB_WIDTH)
        web_name = src.stem + '.webp'
        img_web.save(
            web_dir / web_name,
            format='WEBP',
            quality=WEB_QUALITY,
            icc_profile=srgb_icc
        )

        full_kb = (full_dir / full_name).stat().st_size // 1024
        web_kb  = (web_dir  / web_name ).stat().st_size // 1024
        print(f"full={full_kb}KB  web={web_kb}KB")

    print(f"\n✓ {len(files)} fotos procesadas.")
    print(f"  Web  → {web_dir}")
    print(f"  Full → {full_dir}")


if __name__ == '__main__':
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)

    src = Path(sys.argv[1])
    dst = Path(sys.argv[2])

    if not src.exists():
        print(f"Error: carpeta de entrada no existe: {src}")
        sys.exit(1)

    process_folder(src, dst)
