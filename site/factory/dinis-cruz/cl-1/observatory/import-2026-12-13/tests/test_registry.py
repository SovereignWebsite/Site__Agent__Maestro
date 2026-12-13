"""Offline fixtures for identity resolution. No credentials, keys or sessions."""
import sys
import unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]/"tools"))
from collect_registry import project, delivery
from registry import resolve

class IdentityTest(unittest.TestCase):
    def test_alias_and_membership(self):
        rows = [
            ("Accounts","site/accounts/accounts.json",{"accounts":[{"id":"cl-2","was":"B","platform":"Claude"}]}),
            ("Home","actor/agent.json",{"agent":"cl-2.lead@owner","children":[{"agent":"helper.b"}]}),
            ("Home","helper/agent.json",{"name":"helper.b","reports_to":"cl-2.lead@owner (gen 3)","session":"REDACT"}),
            ("Home","site/keys/helper.b.json",{"agent":"helper.b@owner","signing_fingerprint":"REDACT"}),
            ("AgileCell__Demo__Example","cell.json",{"members":["helper.b","generic role"]})]
        labels,edges=resolve(*project(rows))
        self.assertEqual(len(labels),2)
        helper=next(x for x in labels if x['id']=='helper.b@owner')
        self.assertEqual(helper['accountBasis'],'legacy')
        self.assertEqual(helper['cells'],['AgileCell__Demo__Example'])
        self.assertTrue(helper['signingFingerprintPresent'])
        self.assertNotIn('REDACT',str(labels))
        self.assertEqual([(e['from'],e['to'],e['kind']) for e in edges],
                         [('cl-2.lead@owner','helper.b@owner','reports_to')])
    def test_ambiguous_short_name(self):
        claims=[dict(id=id,n='demo',p='area/agent.json',kind='agent') for id in ['x.worker','x.worker@one','x.worker@two']]
        labels,edges=resolve(claims,[])
        self.assertEqual(len(labels),3)
        self.assertTrue(all(a['account'] is None for a in labels))
        self.assertFalse(edges)
    def test_delivery_generation(self):
        labels=delivery([('demo','page-team.json',{'agents':[{'agent':'cl-4.worker@owner (gen 1)'},{'agent':'cl-4.worker-2@owner (gen 2)'}]})])
        self.assertEqual([a['id'] for a in labels],['cl-4.worker@owner','cl-4.worker-2@owner'])

if __name__=='__main__':
    unittest.main()
