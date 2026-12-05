from pathlib import Path
from html.parser import HTMLParser
import json, struct
root=Path(__file__).resolve().parents[1]/'dist'
class Links(HTMLParser):
 def __init__(self): super().__init__(); self.links={}
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='link': self.links[a['rel']]=a
p=Links();p.feed((root/'index.html').read_text())
def check_png(file,size):
 assert file.startswith('https://swatch-star.github.io/deku/life/')
 data=(root/file.rsplit('/',1)[-1]).read_bytes()
 assert data[:8]==b'\x89PNG\r\n\x1a\n'
 assert struct.unpack('>II',data[16:24])==(size,size)
check_png(p.links['apple-touch-icon']['href'],180)
check_png(p.links['icon']['href'],192)
m=json.loads((root/p.links['manifest']['href']).read_text())
assert m['display']=='standalone'
for icon in m['icons']: check_png(icon['src'],int(icon['sizes'].split('x')[0]))
assert 'ysr-logo.jpg' in (root/'index.html').read_text()
assert 'background:#05815d' in (root/'style.css').read_text()
print('Brand and install icons verified')
