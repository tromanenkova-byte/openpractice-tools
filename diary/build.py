from pathlib import Path
import base64,hashlib
p=Path(__file__).parent
js=(p/'core.js').read_text()+'\n'+(p/'app.js').read_text()
assert '</script' not in js.lower()
sha='sha256-'+base64.b64encode(hashlib.sha256(js.encode()).digest()).decode()
html=(p/'template.html').read_text().replace('__HASH__',sha).replace('__STYLE__',(p/'style.css').read_text()).replace('__SCRIPT__',js)
(p/'Practice_Diary_Prototype.html').write_text(html)
