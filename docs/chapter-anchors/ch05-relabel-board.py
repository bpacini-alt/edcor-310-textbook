"""Replace the chalkboard header "Odds if fair" with "Chance if fair" in every frame
of the Chapter 5 animation and in its reduced-motion still. Board texture is taken
from the blank gap between "Heads so far" and the old label in the same frame."""
import sys
from PIL import Image, ImageDraw, ImageFont
FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17.5)
INK = (220, 227, 212)
X0, X1, Y0, Y1 = 884, 1004, 121, 145          # area to clear (old label plus room for the new one)
SRC_X0 = 756                                     # blank board just right of "Heads so far"
FEATHER = 5

def relabel(frame):
    f = frame.convert('RGB')
    w = X1 - X0
    patch = f.crop((SRC_X0, Y0, SRC_X0 + w, Y1))
    mask = Image.new('L', patch.size, 255)
    md = ImageDraw.Draw(mask)
    for i in range(FEATHER):
        a = int(255 * (i + 1) / (FEATHER + 1))
        md.line([(i, 0), (i, patch.height)], fill=a)
        md.line([(w - 1 - i, 0), (w - 1 - i, patch.height)], fill=a)
    f.paste(patch, (X0, Y0), mask)
    d = ImageDraw.Draw(f)
    text = 'Chance if fair'
    b = FONT.getbbox(text)
    cx = (895 + 992) / 2
    x = cx - (b[2] - b[0]) / 2 - b[0]
    y = 126 - b[1]
    d.text((x, y), text, font=FONT, fill=INK)
    return f

if __name__ == '__main__':
    gif, still, out_webp, out_still = sys.argv[1:5]
    g = Image.open(gif)
    frames, durs = [], []
    for i in range(g.n_frames):
        g.seek(i); frames.append(relabel(g)); durs.append(g.info.get('duration', 100))
    frames[0].save(out_webp, 'WEBP', save_all=True, append_images=frames[1:], duration=durs,
                   loop=0, quality=88, method=6)
    relabel(Image.open(still)).save(out_still, 'WEBP', quality=90, method=6)
    frames[-1].save('/tmp/slim/relabel-last.png'); frames[0].save('/tmp/slim/relabel-first.png')
    print('frames', len(frames), 'durations', durs)
