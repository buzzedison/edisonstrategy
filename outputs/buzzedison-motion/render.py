from PIL import Image, ImageDraw, ImageFont, ImageOps
import subprocess, math
from pathlib import Path
O=Path(__file__).parent
W,H=1080,1920
cream='#f4f2ec'; dark='#1c1c1c'; gold='#D4AF37'
font='/System/Library/Fonts/Supplemental/Arial.ttf'; bold='/System/Library/Fonts/Supplemental/Arial Bold.ttf'
portrait=ImageOps.exif_transpose(Image.open('/Users/apple/Documents/work/Buzzedison/photo assets/edisonaboutnew.jpg')).convert('RGB')
logo=Image.open('/Users/apple/Documents/web/buzzedison/public/logo.png').convert('RGB').crop((65,438,960,585))
mask=ImageOps.invert(logo.convert('L')).point(lambda x:min(255,int(x*1.4)))
def ease(x):return 1-(1-max(0,min(1,x)))**3
def txt(im,s,x,y,size=50,color=cream,strong=False):ImageDraw.Draw(im).text((int(x),int(y)),s,font=ImageFont.truetype(bold if strong else font,size),fill=color)
def wordmark(im,x,y,w,c):
 m=mask.resize((w,int(w*mask.height/mask.width)),Image.Resampling.LANCZOS);im.paste(c,(x,y,x+m.width,y+m.height),m)
def frame(t,outro=False):
 im=Image.new('RGB',(W,H),cream if outro else dark);d=ImageDraw.Draw(im)
 if not outro:
  # Full-width portrait with a slow camera push, revealed upward.
  z=1.02+.045*t/6
  p=ImageOps.fit(portrait,(int(1080*z),int(1100*z)),centering=(.5,.38));p=p.crop(((p.width-1080)//2,0,(p.width+1080)//2,1100))
  y=int(830+1100*(1-ease(t/1.3)));im.paste(p,(0,y))
  d=ImageDraw.Draw(im);wordmark(im,74,70,310,cream)
  txt(im,'STRATEGY  /  SYSTEMS  /  EXECUTION',76,185,25,'#aaa79f')
  for k,s in enumerate(['Clarity.','Then action.']):
   a=ease((t-.25-k*.22)/.8);txt(im,s,70+int(120*(1-a)),280+k*138,113,cream,True)
  d.line((78,640,int(78+920*ease((t-.7)/1)),640),fill=gold,width=4)
  txt(im,'EDISON ADE',78,696,35,cream,True);txt(im,'Founder. Operator. Strategy partner.',78,755,30,'#bcb9b1')
  d.rectangle((0,1830,1080,1920),fill=dark);txt(im,'BUZZEDISON.COM',76,1856,28,cream)
 else:
  wordmark(im,76,80,360,dark)
  for j in range(4):
   r=220+j*115+30*math.sin(t*.7);cx=1020;cy=1470
   d.ellipse((cx-r,cy-r,cx+r,cy+r),outline='#dad6ca',width=2)
  txt(im,'YOUR NEXT MOVE',78,390,28,'#6b675f')
  for k,s in enumerate(['Find clarity.','Build what','comes next.']):
   a=ease((t-.2-k*.15)/.7);txt(im,s,76,500+k*132+int(70*(1-a)),103,dark,True)
  d.line((80,1000,int(80+920*ease(t)),1000),fill=dark,width=3)
  txt(im,'Strategy. Products. Operating systems.',80,1050,38,dark)
  d.rounded_rectangle((78,1220,710,1345),radius=62,fill=dark)
  txt(im,'buzzedison.com',126,1257,47,cream,True)
  txt(im,'EDISON ADE',80,1760,32,dark,True)
  txt(im,'Founder. Operator. Strategy partner.',80,1820,30,'#6b675f')
 return im
for name,seconds,end in [('intro',6,False),('outro',4,True)]:
 cmd=['ffmpeg','-y','-v','error','-f','rawvideo','-vcodec','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-t',str(seconds),'-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',str(O/(name+'.mp4'))]
 p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
 for i in range(seconds*30):p.stdin.write(frame(i/30,end).tobytes())
 p.stdin.close();assert p.wait()==0
 frame(3,end).save(O/(name+'.jpg'))
 print(name+' ready',flush=True)
