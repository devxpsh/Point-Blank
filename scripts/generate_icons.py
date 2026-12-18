import os
from PIL import Image, ImageDraw

os.makedirs('icons', exist_ok=True)

sizes = [16, 48, 128]

for size in sizes:
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Background rounded circle/rect
    # Vibrant deep blue / cyan gradient feel
    padding = max(1, int(size * 0.06))
    draw.rounded_rectangle(
        [padding, padding, size - padding, size - padding],
        radius=int(size * 0.25),
        fill=(14, 116, 144) # teal-cyan
    )
    
    # Graduation cap / key shape in white
    # Triangle top
    center_x = size // 2
    top_y = int(size * 0.30)
    mid_y = int(size * 0.48)
    bot_y = int(size * 0.66)
    width = int(size * 0.38)
    
    points = [
        (center_x, top_y),
        (center_x + width, mid_y),
        (center_x, bot_y),
        (center_x - width, mid_y),
    ]
    draw.polygon(points, fill=(255, 255, 255))
    
    # Inner accent dot/bolt
    dot_r = max(1, int(size * 0.08))
    draw.ellipse(
        [center_x - dot_r, mid_y - dot_r, center_x + dot_r, mid_y + dot_r],
        fill=(245, 158, 11) # amber
    )

    # Save
    img.save(f'icons/icon-{size}.png', 'PNG')

print("Icons generated successfully!")
