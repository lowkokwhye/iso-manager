"use client";import{useEffect,useState}from"react";
const modules=[
["Controls & SoA","ISO 27001:2022 + ISO 27701:2019","Maintain applicability, implementation status and justification for ISMS and PIMS controls.","/controls"],
["Scope & Context","ISO clauses 4.1–4.2","Determine external/internal context, interested parties, risks, opportunities and associated control measures.","/scope-context"],
["Risks","Risk management","Assess information-security risks, residual exposure and the highest-priority treatment actions.","/risks"],
["Information Classification","Information handling","Maintain the master list of records classified as Secret, Confidential, Restricted or Public.","/classification"],
["Findings & Actions","Corrective action","Track audit findings, root causes, corrections, corrective actions and effectiveness verification.","/findings"],
["Evidence","Audit evidence","Maintain objective evidence supporting control implementation, compliance and audit readiness.","/evidence"],
["Assets","Asset register","Maintain accountable records of information and technology assets throughout their lifecycle.","/assets"],
["Privacy / ROPA","ISO 27701","Document personal-data processing activities, purposes, lawful basis, retention, transfers and safeguards.","/privacy"],
["Applications","Privacy systems register","Record applications that process or store information and document their privacy due diligence.","/applications"],
["Internal Audits","ISO assurance","Plan and document internal audits, scope, criteria, conclusions and findings.","/audits"],
["Management Review","Leadership oversight","Record formal ISMS/PIMS management reviews, decisions, actions and follow-up.","/management"],
["Calendar","ISO events & deadlines","Coordinate audits, reviews, exercises, training and other management-system events.","/calendar"],
["Training & Competency","Awareness & competence","Track awareness activities, training completion and competency assessment.","/training"],
["Vendors & Third Parties","Supplier assurance","Manage supplier security/privacy due diligence, safeguards and periodic reviews.","/vendors"],
["Compliance Obligations","Legal & contractual","Track applicable legal, regulatory, contractual and other compliance requirements.","/compliance"],
["Data Subject Requests","Privacy rights","Track privacy rights requests, response deadlines, outcomes and completion.","/dsr"],
["Incidents","Security & privacy","Manage security incidents and personal-data breaches through investigation and closure.","/incidents"],
["Continual Improvement","ISMS/PIMS improvement","Track improvement opportunities, ownership, target dates and outcomes.","/improvements"],
["Audit Mode","Auditor workspace","Open a read-only overview of key ISMS/PIMS registers and audit-readiness information.","/audit-mode"],
["Audit Log","Governance & traceability","Review immutable user and system activity across ISO Manager.","/audit-log"],
["Users & RBAC","Microsoft Entra ID","Manage portal users, access roles and identity information for controlled system access.","/users"]
];
export default function Dashboard(){const[m,setM]=useState({}),[me,setMe]=useState(null);useEffect(()=>{fetch("/api/dashboard").then(r=>r.json()).then(setM);fetch("/api/session").then(r=>r.json()).then(x=>setMe(x.user))},[]);
return <main className="shell"><header className="top"><div><div className="eyebrow">ISO MANAGER</div><h1>ISMS & PIMS Command Centre</h1><p>Audit readiness and management workspace.</p></div></header><section className="metrics"><div><b>{m.openRisks??"—"}</b><span>Open risks</span></div><div><b>{m.openFindings??"—"}</b><span>Open findings</span></div><div><b>{m.overdueActions??"—"}</b><span>Overdue actions</span></div><div><b>{m.controls??"—"}</b><span>Controls registered</span></div></section><section className="metrics secondary"><div><b>{m.documentReviews??"—"}</b><span>Document reviews ≤30d</span></div><div><b>{m.evidenceExpiring??"—"}</b><span>Evidence expiring ≤30d</span></div><div><b>{m.assets??"—"}</b><span>Active assets</span></div><div><b>{m.privacy??"—"}</b><span>ROPA activities</span></div><div><b>{m.upcomingEvents??"—"}</b><span>Events due ≤30d</span></div></section><section className="grid">{modules.filter(([t])=>t!=="Users & RBAC"||me?.role==="SYSTEM_ADMIN").map(([t,k,desc,h])=><a className="card" href={h} key={t}><small>{k}</small><h2>{t}</h2><p>{desc}</p><strong>Manage records →</strong></a>)}</section></main>}