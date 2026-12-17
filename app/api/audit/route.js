import { PrismaClient } from "@prisma/client";import {NextResponse} from "next/server";
const prisma=global.__isoPrisma||(global.__isoPrisma=new PrismaClient());
export async function GET(){const data=await prisma.auditEvent.findMany({orderBy:{createdAt:"desc"},take:250});return NextResponse.json(data)}
