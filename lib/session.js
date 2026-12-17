import {createHmac,timingSafeEqual} from "crypto";
const COOKIE="iso_session",TTL=60*60*12;
function secret(){const s=process.env.AUTH_SECRET;if(!s||s.length<32)throw new Error("AUTH_SECRET must be configured with at least 32 characters");return s}
function enc(v){return Buffer.from(JSON.stringify(v)).toString("base64url")}
function sig(v){return createHmac("sha256",secret()).update(v).digest("base64url")}
export function createSession(userId,authMethod="local"){const payload=enc({uid:userId,am:authMethod,iat:Math.floor(Date.now()/1000),exp:Math.floor(Date.now()/1000)+TTL});return payload+"."+sig(payload)}
export function readSession(req){try{const token=req.cookies?.get?.(COOKIE)?.value;if(!token)return null;const[p,s]=token.split(".");if(!p||!s)return null;const a=Buffer.from(sig(p)),b=Buffer.from(s);if(a.length!==b.length||!timingSafeEqual(a,b))return null;const x=JSON.parse(Buffer.from(p,"base64url").toString("utf8"));if(!x.uid||!x.exp||x.exp<Math.floor(Date.now()/1000))return null;return x}catch{return null}}
export function setSessionCookie(res,userId,authMethod="local",secure=true){res.cookies.set(COOKIE,createSession(userId,authMethod),{httpOnly:true,sameSite:"lax",secure,path:"/",maxAge:TTL});res.cookies.set("iso_user","",{httpOnly:true,path:"/",maxAge:0});return res}
export function clearSessionCookie(res){res.cookies.set(COOKIE,"",{httpOnly:true,path:"/",maxAge:0});res.cookies.set("iso_user","",{httpOnly:true,path:"/",maxAge:0});return res}
