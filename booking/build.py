from pathlib import Path
import base64,hashlib,subprocess
root=Path(__file__).parent
config=subprocess.check_output(['node','-e',"process.stdout.write(require('./core.js').encodeConfig(require('./core.js').demo))"],cwd=root,text=True)
js=(root/'core.js').read_text()+'\n'+(root/'app.js').read_text()
assert '</script' not in js.lower(), 'embedded script terminator'
sha='sha256-'+base64.b64encode(hashlib.sha256(js.encode()).digest()).decode()
html=(root/'template.html').read_text().replace('__HASH__',sha).replace('__STYLE__',(root/'style.css').read_text()).replace('__CONFIG__',config).replace('__SCRIPT__',js)
(root/'OpenPractice_Booking.html').write_text(html)
