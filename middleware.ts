import { auth } from "@/auth"
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";

export default async function middleware(req: NextRequest, ev: NextFetchEvent) {
    const session = await auth();
    
    // Si no hay sesión, redirigir al login
    if (!session) {
        return NextResponse.redirect(new URL('/api/auth/signin', req.url));
    }
    return NextResponse.next();
}

// Configuración: Protegemos todo MENOS las rutas de API y archivos estáticos
export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};