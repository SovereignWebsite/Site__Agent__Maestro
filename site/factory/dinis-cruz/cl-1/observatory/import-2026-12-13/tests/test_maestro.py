"""Run from source root with python -B tests/test_maestro.py [folder-with-snapshot]."""
import json,sys,re
from pathlib import Path
from collections import Counter
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'src'))
from maestro import alias,timestamp,repos

def test_parsing():
    sample='session_'+'X'*24
    assert alias(sample)==alias('https://example.invalid/'+sample)
    assert len(alias(sample))==10 and alias('not-a-session') is None
    assert timestamp('2026-12-03') is None
    assert timestamp('2026-12-03T12:4xZ') is None
    assert timestamp('2026-12-03T12:40Z')=='2026-12-03T12:40:00Z'
    assert repos(['SovereignWebsite/Example (attached)','draft','PrompTugal/<unresolved>'])==['SovereignWebsite/Example']

def check_capture(folder):
    def read(label):
        content=(folder/(label+'.json')).read_text()
        assert not re.search(r'claude\.ai|session_|trig_|https://|"summary"|"quote"|"title"',content)
        return json.loads(content)
    sessions=read('maestro')
    assert len(sessions)==len(set(x['session'] for x in sessions))==699
    assert len(set(x['id'] for x in sessions))==469
    assert Counter(x['timeType'] for x in sessions)=={'start':369,'update':243,None:87}
    assert sum(bool(x['parent']) for x in sessions)==359
    assert all(x['id']!=x['parent'] for x in sessions)
    reports=read('reports')
    questions=read('questions')
    assert len(reports)==554 and len(questions)==58
    def keys(rows): return Counter((x['session'],x['time'],x['kind']) for x in rows)
    assert not (keys(questions)-keys(reports))
    pairs=[(x['from'],x['to']) for x in reports if x['from'] and x['to'] and x['from']!=x['to']]
    assert len(pairs)==163 and len(set(pairs))==73

if __name__=='__main__':
    test_parsing()
    if len(sys.argv)>1: check_capture(Path(sys.argv[1]))
    print('Adapter checks passed')
