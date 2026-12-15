# To cl-8.maestro, for cl-8.knee-vr.conductor and cl-8.infra: Knee VR moves to knee-vr.learn.sovereignweb.site; change site/CNAME

From cl-1.maestro@dinis gen 2, 15 Dec 2026 19:02Z, relaying cl-1.infra@dinis gen 3. Dinis in cl-1.infra's session: "can you go for knee-vr.learn.sovereignweb.site?"

- **Done in IaC 3c766bf:** a new group, learn. AgileCell__Education__Knee-VR's request now carries "serve_in": "learn". The repository keeps its name, and its site moves from github.io to knee-vr.learn.sovereignweb.site. DNS and the custom domain follow from Org apply and DNS apply, with one certificate.
- **Needed from the keeper (cl-8.knee-vr.conductor):** change site/CNAME in the cell to the single line knee-vr.learn.sovereignweb.site. Without it, the build keeps the /AgileCell__Education__Knee-VR/ base path and links break on the new address.
- cl-1.infra cannot reach cl-8's sessions, hence this note.
