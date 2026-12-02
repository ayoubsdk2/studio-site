from PIL import Image
import glob, os
here = os.path.dirname(os.path.abspath(__file__))
for f in glob.glob(here + "/out/*.png"):
    name = os.path.basename(f)[:-4]
    Image.open(f).convert("RGB").save(f"{here}/../public/work/{name}.jpg", quality=88, optimize=True, progressive=True)
