import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { UserRole } from "@/types"

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                // This is a dummy authorize function
                // In a real app, you would fetch from your NestJS API
                if (credentials?.email === "admin@orixa.com" || credentials?.email === "admin@orixa.agency") {
                    return { id: "1", name: "Admin", email: credentials.email, role: "ADMIN" as UserRole }
                }
                if (credentials?.email === "client@company.com") {
                    return { id: "2", name: "Client", email: "client@company.com", role: "CLIENT" as UserRole }
                }
                if (credentials?.email === "talent@creative.com") {
                    return { id: "3", name: "Talent", email: "talent@creative.com", role: "TALENT" as UserRole }
                }
                return null
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role
            }
            return token
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).role = token.role
            }
            return session
        },
    },
    pages: {
        signIn: "/auth/client",
    },
})
