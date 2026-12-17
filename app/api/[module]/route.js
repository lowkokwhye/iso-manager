import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
const prisma=global.__isoPrisma||(global.__isoPrisma=new PrismaClient());
const allowed={controls:"control",documents:"document",risks:"risk",findings:"finding",evidence:"evidence",assets:"asset",privacy:"ropa",users:"user"};
export async function GET(req,{params}){const {module}=await params;const model=allowed[module];if(!model)return NextResponse.json({error:"Unknown module"},{status:404});const data=await prisma[model].findMany({orderBy:{createdAt:"desc"}});return NextResponse.json(data)}
export async function POST(req,{params}){const {module}=await params;const model=allowed[module];if(!model)return NextResponse.json({error:"Unknown module"},{status:404});try{const body=await req.json();const data=await prisma[model].create({data:body});await prisma.auditEvent.create({data:{actor:req.headers.get("x-user")||"system",action:"CREATE",entityType:module,entityId:data.id,details:{source:"api"}}});return NextResponse.json(data,{status:201})}catch(e){return NextResponse.json({error:"Unable to create record",detail:e.message},{status:400})}}
