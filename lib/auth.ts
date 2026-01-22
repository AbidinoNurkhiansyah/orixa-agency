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
                if (!credentials?.email || !credentials?.password) return null;

                try {
                    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1'}/auth/login`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            email: credentials.email,
                            password: credentials.password
                        }),
                    });

                    const data = await response.json();

                    if (!response.ok) {
                        return null;
                    }

                    // Mapping backend response to NextAuth user object
                    return {
                        id: data.user.id,
                        name: data.user.username,
                        email: data.user.email,
                        role: data.user.role,
                        client_profile: data.user.client_profile,
                        talent_profile: data.user.talent_profile,
                        accessToken: data.access_token,
                    };
                } catch (error) {
                    console.error("Auth error:", error);
                    return null;
                }
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role
                token.client_profile = (user as any).client_profile
                token.talent_profile = (user as any).talent_profile
            }
            return token
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).role = token.role;
                (session.user as any).client_profile = token.client_profile;
                (session.user as any).talent_profile = token.talent_profile;
            }
            return session
        },
    },
    pages: {
        signIn: "/auth/client",
    },
})
