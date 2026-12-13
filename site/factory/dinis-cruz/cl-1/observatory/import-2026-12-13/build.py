from pathlib import Path
p=Path(__file__).resolve().parent
src=p/'src'
def joined(files):return '\n;\n'.join((src/f).read_text() for f in files)
css='\n'.join(f.read_text() for f in sorted(src.glob('*.css')))
code=joined([s+'.js' for s in ['app','galaxy','network','timeline','control','routes']])+ ';init()'
data=(p/'data/snapshot.json').read_text().replace('<',r'\u003c')
assert 'claude.ai/code/' not in data and 'session_' not in data
(p/'dist/index.html').write_text((src/'page.html').read_text().replace('STYLE_HERE',css).replace('CODE_HERE',code).replace('DATA_HERE',data))
