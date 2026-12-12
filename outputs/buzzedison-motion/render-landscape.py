from PIL import Image,ImageDraw,ImageFont,ImageOps
from pathlib import Path
import subprocess
O=Path(__file__).parent
A=Path('/Users/apple/Documents/work/Buzzedison/photo assets')
cream='#f4f2ec';dark='#1c1c1c'
font='/System/Library/Fonts/Supplemental/Arial.ttf';bold='/System/Library/Fonts/Supplemental/Arial Bold.ttf'
logo=Image.open('/Users/apple/Documents/web/buzzedison/public/logo.png').convert('RGB').crop((65,438,960,585));mask=ImageOps.invert(logo.convert('L')).point(lambda x:min(255,int(x*1.4)))
photos=[ImageOps.exif_transpose(Image.open(A/n)).convert('RGB') for n in ['edisonaboutnew.jpg','edisonnew.png']]
def ease(x):return 1-(1-max(0,min(1,x)))**3
def text(im,s,x,y,size,col,b=False):ImageDraw.Draw(im).text((int(x),int(y)),s,font=ImageFont.truetype(bold if b else font,size),fill=col)
def frame(t,end):
 im=Image.new('RGB',(1920,1080),cream if end else dark);fg=dark if end else cream
 z=1+.035*t/6;p=ImageOps.fit(photos[int(end)],(int(820*z),int(1080*z)),centering=(.5,.3));x=int(1100+820*(1-ease(t/1.1)));im.paste(p,(x,-int((p.height-1080)/3)))
 d=ImageDraw.Draw(im);m=mask.resize((430,71),Image.Resampling.LANCZOS);im.paste(fg,(90,85,520,156),m)
 text(im,'EDISON ADE',94,286,30,fg,True)
 lines=['Find clarity.','Build what','comes next.'] if end else ['Clarity.','Then action.']
 for k,s in enumerate(lines):text(im,s,88+int(80*(1-ease((t-.15-k*.17)/.7))),380+k*125,104,fg,True)
 d.line((94,800,int(94+850*ease(t/1.2)),800),fill='#D4AF37',width=4)
 text(im,'buzzedison.com' if end else 'Founder. Operator. Strategy partner.',94,855,41,fg)
 text(im,'BUZZEDISON  /  STRATEGY & EXECUTION',94,985,23,fg)
 return im
for name,secs,end in [('landscape-intro',6,False),('landscape-outro',4,True)]:
 p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','30','-i','-','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-t',str(secs),'-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k',str(O/(name+'.mp4'))],stdin=subprocess.PIPE)
 for i in range(secs*30):p.stdin.write(frame(i/30,end).tobytes())
 p.stdin.close();assert p.wait()==0
 frame(3,end).save(O/(name+'.jpg'))
 print(name+' ready',flush=True)
(O/'screen-sequence.txt').write_text("file 'landscape-intro.mp4'\nfile '/Users/apple/Desktop/Screen Recording 2026-10-15 - Cinematic.mp4'\nfile 'landscape-outro.mp4'\n")
