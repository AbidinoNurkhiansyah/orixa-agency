import { auth } from "./lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
    const isLoggedIn = !!req.auth
    const isOnDashboard = req.nextUrl.pathname.startsWith("/client") ||
        req.nextUrl.pathname.startsWith("/agency") ||
        req.nextUrl.pathname.startsWith("/talent") ||
        req.nextUrl.pathname.startsWith("/admin")
    const isOnLoginPage = req.nextUrl.pathname.startsWith("/auth/client") ||
        req.nextUrl.pathname.startsWith("/auth/agency") ||
        req.nextUrl.pathname.startsWith("/auth/talent") ||
        req.nextUrl.pathname.startsWith("/auth/admin")
    const isOnLandingPage = req.nextUrl.pathname === "/"

    if ((isOnLoginPage || isOnLandingPage) && isLoggedIn) {
        const role = (req.auth?.user as any)?.role?.toLowerCase()
        return NextResponse.redirect(new URL(`/${role}/dashboard`, req.nextUrl))
    }

    if (isOnDashboard && !isLoggedIn) {
        if (req.nextUrl.pathname.startsWith("/admin")) {
            return NextResponse.redirect(new URL("/auth/admin", req.nextUrl))
        }
        if (req.nextUrl.pathname.startsWith("/agency")) {
            return NextResponse.redirect(new URL("/auth/agency", req.nextUrl))
        }
        return NextResponse.redirect(new URL("/auth/client", req.nextUrl))
    }

    // Role protection
    if (isLoggedIn) {
        const role = (req.auth?.user as any)?.role?.toLowerCase()
        const path = req.nextUrl.pathname

        if (path.startsWith("/admin") && role !== "admin") {
            return NextResponse.redirect(new URL(`/${role}/dashboard`, req.nextUrl))
        }
        if (path.startsWith("/client") && role !== "client") {
            return NextResponse.redirect(new URL(`/${role}/dashboard`, req.nextUrl))
        }
        if (path.startsWith("/agency") && role !== "agency") {
            return NextResponse.redirect(new URL(`/${role}/dashboard`, req.nextUrl))
        }
        if (path.startsWith("/talent") && role !== "talent") {
            return NextResponse.redirect(new URL(`/${role}/dashboard`, req.nextUrl))
        }
    }

    return NextResponse.next()
})

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
