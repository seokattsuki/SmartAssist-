import { scalekit }  from "@/lib/scalekit";
import { url } from "inspector";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`;
    const url =scalekit.getAuthorizationUrl(redirectUri)
    console.log(url)
    return NextResponse.redirect(url);

}