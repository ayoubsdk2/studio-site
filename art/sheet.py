from PIL import Image
import glob,sys,os
d=os.path.dirname(os.path.abspath(__file__))
fs=sorted(glob.glob(d+"/out/*.png"))
s=Image.new("RGB",(1440,360*((len(fs)+2)//3)),(60,0,60))
for i,f in enumerate(fs):
    im=Image.open(f).convert("RGB"); im.thumbnail((478,358)); s.paste(im,((i%3)*481,(i//3)*360))
s.save(sys.argv[1])
