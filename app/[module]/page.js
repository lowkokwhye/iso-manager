const defs={
controls:["Controls & Statement of Applicability","Record applicability, justification, implementation status, owner and review date."],
documents:["Controlled Documents","Track controlled information, versions, approvals, owners, locations and review dates."],
risks:["Risk Register","Manage inherent risk, treatment, residual risk, ownership and due dates."],
findings:["Findings & Corrective Actions","Capture audit findings, root cause, corrections and corrective actions."],
evidence:["Evidence Register","Map audit evidence to controls and track evidence ownership and validity."],
assets:["Asset Register","Track information assets, classification, ownership, custody and periodic review."],
privacy:["Privacy / ROPA","Maintain records of processing activities for the privacy information management system."],
users:["Users & RBAC","Application roles mapped to Microsoft Entra identities."]
};
export default async function Module({params}){const {module}=await params;const d=defs[module];if(!d)return <main className="shell"><h1>Module not found</h1></main>;return <main className="shell"><a href="/">← Command Centre</a><header className="top" style={{marginTop:18}}><div><div className="eyebrow">ISO MANAGER</div><h1>{d[0]}</h1><p>{d[1]}</p></div></header><section className="notice"><b>Module active</b><p>The database model and API for this module are deployed. Records can be created through <code>/api/{module}</code>. The next UI iteration will add the record table/forms on top of this API without changing the data model.</p></section></main>}
