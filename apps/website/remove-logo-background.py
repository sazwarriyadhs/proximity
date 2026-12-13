from PIL import Image

path = "public/branding/proximity-wifi-logo-square.png"
backup = path + ".original.png"

img = Image.open(path).convert("RGBA")
img.save(backup)

pixels = img.load()

for y in range(img.height):
    for x in range(img.width):
        r, g, b, a = pixels[x, y]

        # Hapus background putih dan hampir putih
        whiteness = min(r, g, b)

        if r > 240 and g > 240 and b > 240:
            alpha = max(0, 255 - whiteness)
            pixels[x, y] = (r, g, b, alpha)

img.save(path, "PNG", optimize=True)

print("Logo diproses.")
print("Backup:", backup)
print("Mode:", Image.open(path).mode)
