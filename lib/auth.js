import {readSession} from "./session";import {PrismaClient} from "@prisma/client";
const prisma=global.__isoPrisma||(global.__isoPrisma=new PrismaClient());
export const roleLabels={SYSTEM_ADMIN:"System Admin",ISMS_MANAGER:"ISMS Manager",PRIVACY_MANAGER:"Privacy Manager",CONTROL_OWNER:"Control Owner",DOCUMENT_OWNER:"Document Owner",APPROVER:"Approver",INTERNAL_AUDITOR:"Internal Auditor",EMPLOYEE:"Employee",EXTERNAL_AUDITOR:"External Auditor"};
const privacy=new Set(["privacy","applications","dsr","incidents"]);
const governance=new Set(["controls","scopecontext","risks","findings","evidence","assets","classification","audits","management","calendar","training","vendors","compliance","improvements","documents"]);
export function permissions(role,module){
 const read=module==="users"?role==="SYSTEM_ADMIN":true;
 if(role==="SYSTEM_ADMIN")return{read,create:true,update:true,delete:true,manageUsers:true};
 if(role==="ISMS_MANAGER")return{read,create:module!=="users",update:module!=="users",delete:module!=="users",manageUsers:false};
 if(role==="PRIVACY_MANAGER"){const w=privacy.has(module)||["evidence","findings","documents","compliance","training","calendar"].includes(module);return{read,create:w,update:w,delete:w,manageUsers:false}}
 if(role==="CONTROL_OWNER"){const w=["controls","risks","evidence"].includes(module);return{read,create:w,update:w,delete:false,manageUsers:false}}
 if(role==="DOCUMENT_OWNER"){const w=["documents","evidence"].includes(module);return{read,create:w,update:w,delete:false,manageUsers:false}}
 if(role==="APPROVER")return{read,create:false,update:module==="documents",delete:false,manageUsers:false};
 if(role==="INTERNAL_AUDITOR"){const w=["audits","findings","evidence"].includes(module);return{read,create:w,update:w,delete:false,manageUsers:false}}
 return{read,create:false,update:false,delete:false,manageUsers:false};
}
export async function currentUser(req){
 const session=readSession(req);if(!session)return null;
 return prisma.user.findFirst({where:{id:session.uid,active:true}});
}
export async function authorize(req,module,action="read"){
 const user=await currentUser(req);if(!user)return{ok:false,status:401,error:"Sign in required"};
 if(module==="users"&&user.role!=="SYSTEM_ADMIN")return{ok:false,status:403,error:"Users & RBAC access is restricted to System Administrators"};
 if(module==="auditlog"&&!["SYSTEM_ADMIN","ISMS_MANAGER","INTERNAL_AUDITOR"].includes(user.role))return{ok:false,status:403,error:"Audit Log access is restricted"};
 const p=permissions(user.role,module);const allowed=module==="users"&&action!=="read"?p.manageUsers:p[action];
 return allowed?{ok:true,user,permissions:p}:{ok:false,status:403,error:"You do not have permission to perform this action"};
}