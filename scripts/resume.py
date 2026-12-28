"""Rebuild public assets solely from approved portfolio content."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.utils import simpleSplit
from reportlab.lib.pagesizes import A4
from PIL import Image, ImageDraw,ImageFont
import json
d=json.loads(Path('src/data/profile.json').read_text(encoding='utf-8'))
out=Path('public')
c=canvas.Canvas(str(out/'Anusha-Halakeri.pdf'),pagesize=A4)
c.setAuthor(d['name'])
c.setTitle(d['name']+' | Software Engineer')
y=798
def line(s,size=9.5,bold=False,color='#23304b',gap=3):
 global y
 font='Helvetica-Bold' if bold else 'Helvetica'
 c.setFont(font,size)
 c.setFillColor(color)
 for part in simpleSplit(s,font,size,510):
  c.drawString(42,y,part)
  y-=size+gap
def section(s):
 global y
 y-=8
 line(s.upper(),10,True,'#5441b4',5)
def link(name,url,x):
 c.setFillColor('#483bad')
 c.setFont('Helvetica',10)
 c.drawString(x,y,name)
 c.linkURL(url,(x,y-2,x+c.stringWidth(name,'Helvetica',10),y+10),relative=0)
line(d['name'],25,True,gap=1)
line(d['role'],12,True,gap=7)
link(d['email'],'mailto:'+d['email'],42)
for i,(name,url) in enumerate(d['social'].items()):link(name,url,235+80*i)
y-=15
section('Technical skills')
for k,v in d['skills'].items():line(k+'  /  '+v)
section('Internship')
e=d['experience']
line(e['title']+'  |  '+e['org']+'  |  '+e['dates'],10,True)
for task in e['tasks']:line('- '+task)
section('Projects')
for p in d['projects']:
 line(p['title'],10,True)
 line(p['stack'],9,False,'#534699')
 line(p['summary']+' '+p['features'][-1]+'.')
 y-=3
section('Achievements and open source')
for title,org,body in d['awards']:line(title+' - '+org+'. '+body)
section('Education')
for dates,degree,org,score in d['education']:
 line(degree+' | '+score+' | '+dates,9.5,True)
 line(org)
section('Certifications')
for title in d['certifications']:line(title)
assert y>20,y
c.save()
im=Image.new('RGB',(1200,630),'#090a13')
a=ImageDraw.Draw(im)
for r in range(570,0,-2):
 t=(1-r/570)**2
 a.ellipse((945-r,315-r,945+r,315+r),fill=(9+int(88*t),10+int(52*t),19+int(190*t)))
def label(x,y,s,size,color):
 a.text((x,y),s,fill=color,font=ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf',size))
label(70,115,'SOFTWARE ENGINEER',22,'#bdacff')
label(66,215,d['name'],77,'white')
label(70,340,'Java Full Stack Developer',38,'#b6afff')
label(70,477,'Spring Boot    /    React.js    /    SQL',24,'#cbd5ed')
im.save(out/'preview.png',optimize=True)