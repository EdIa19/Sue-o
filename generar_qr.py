"""Genera el QR para esta pagina. Cambia BASE_URL por la URL real de GitHub Pages
de ESTE repo, ej: https://tuusuario.github.io/05-eres-mi-sueno/"""
import qrcode
from qrcode.constants import ERROR_CORRECT_H

BASE_URL = "https://tuusuario.github.io/05-eres-mi-sueno/"
COLOR_FONDO = "#0d2b45"
COLOR_QR = "#f4c95d"

qr = qrcode.QRCode(version=None, error_correction=ERROR_CORRECT_H, box_size=12, border=3)
qr.add_data(BASE_URL)
qr.make(fit=True)
img = qr.make_image(fill_color=COLOR_QR, back_color=COLOR_FONDO).convert("RGB")
img.save("qr.png")
print("QR generado -> qr.png ->", BASE_URL)
