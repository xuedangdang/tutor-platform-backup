import struct, zlib, os

def create_png(width, height, r, g, b):
    def chunk(chunk_type, data):
        c = chunk_type + data
        return struct.pack('>I', len(data)) + c + struct.pack('>I', zlib.crc32(c) & 0xffffffff)

    header = b'\x89PNG\r\n\x1a\n'
    ihdr = chunk(b'IHDR', struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0))

    raw = b''
    for y in range(height):
        raw += b'\x00'
        for x in range(width):
            raw += struct.pack('BBB', r, g, b)

    idat = chunk(b'IDAT', zlib.compress(raw))
    iend = chunk(b'IEND', b'')
    return header + ihdr + idat + iend

os.makedirs('../images/tab', exist_ok=True)

icons = {
    'teacher.png': (153, 153, 153),
    'teacher-active.png': (74, 144, 217),
    'demand.png': (153, 153, 153),
    'demand-active.png': (74, 144, 217),
    'message.png': (153, 153, 153),
    'message-active.png': (74, 144, 217),
    'profile.png': (153, 153, 153),
    'profile-active.png': (74, 144, 217),
}

for name, (r, g, b) in icons.items():
    png = create_png(81, 81, r, g, b)
    path = os.path.join('../images/tab', name)
    with open(path, 'wb') as f:
        f.write(png)
    print(f'Created {path} ({len(png)} bytes)')

print('All icons generated!')
