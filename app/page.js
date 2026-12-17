const modules=[
["Controls & SoA","ISO 27001:2022","Applicability, justification, implementation and control ownership.","/controls"],
["Documents","Controlled information","Version, approval, owner and review-date tracking.","/documents"],
["Risks","Risk management","Inherent/residual scoring, treatment, ownership and due dates.","/risks"],
["Findings & Actions","Corrective action","Audit findings, root cause, correction and corrective action.","/findings"],
["Evidence","Audit evidence","Evidence mapped to controls with retention/expiry awareness.","/evidence"],
["Assets","Asset register","Information assets, classification, owner, custodian and review.","/assets"],
["Privacy / ROPA","ISO 27701","Processing activities, lawful basis, retention, transfers and safeguards.","/privacy"],
["Users & RBAC","Microsoft Entra ID","Single-tenant identity with application-specific roles.","/users"]
];
export default function Home(){return <main className="shell"><header className="top"><div><div className="eyebrow">ISO MANAGER</div><h1>ISMS & PIMS Command Centre</h1><p>ISO/IEC 27001:2022 and ISO/IEC 27701 management workspace.</p></div><div className="badge">NAS · PostgreSQL · Audit trail</div></header><section className="metrics"><div><b>9</b><span>Core capabilities</span></div><div><b>27001</b><span>ISMS</span></div><div><b>27701</b><span>PIMS</span></div><div><b>Entra</b><span>SSO ready</span></div></section><section className="grid">{modules.map(([t,k,d,h])=><a className="card" href={h} key={t}><small>{k}</small><h2>{t}</h2><p>{d}</p><strong>Open module →</strong></a>)}</section><section className="notice"><b>Identity setup</b><p>Entra SSO is configuration-ready. Add tenant/client credentials to Portainer when the Microsoft app registration is created. Until then the management modules remain deployable for initial setup.</p></section></main>}
