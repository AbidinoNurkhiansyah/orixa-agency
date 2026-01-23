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
                    // Force port 3000 for backend
                    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3000/api/v1'}/auth/login`;
                    console.log('🔐 [AUTH] Attempting login to:', apiUrl);
                    console.log('📧 [AUTH] Email:', credentials.email);

                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            email: credentials.email,
                            password: credentials.password
                        }),
                    });

                    console.log('📡 [AUTH] Response status:', response.status, response.statusText);

                    const data = await response.json();
                    console.log('📦 [AUTH] Response data:', JSON.stringify(data, null, 2));

                    if (!response.ok) {
                        console.error('❌ [AUTH] Login failed:', data);
                        return null;
                    }

                    console.log('✅ [AUTH] Login successful for:', data.user?.email);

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
                    console.error("💥 [AUTH] Exception during authentication:", error);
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
                token.accessToken = (user as any).accessToken
            } else {
                token.role = null
                token.client_profile = null
                token.talent_profile = null
                token.accessToken = null
            }
            return token
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).role = token.role;
                (session.user as any).client_profile = token.client_profile;
                (session.user as any).talent_profile = token.talent_profile;
                (session as any).accessToken = token.accessToken;
            }
            return session
        },
    },
    pages: {
        signIn: "/auth/client",
    },
})
