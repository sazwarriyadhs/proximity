from PIL import Image

source = "public/branding/proximity-wifi-logo-square.png"
target = "public/branding/proximity-wifi-logo-transparent.png"

img = Image.open(source).convert("RGBA")
pixels = img.load()

for y in range(img.height):
    for x in range(img.width):
        r, g, b, a = pixels[x, y]

        # Transparansi hanya untuk putih dan hampir putih
        if r >= 245 and g >= 245 and b >= 245:
            pixels[x, y] = (r, g, b, 0)

img.save(target, "PNG", optimize=True)

print("Berhasil:", target)
print("Ukuran:", img.size)
