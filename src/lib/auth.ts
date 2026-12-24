import { authServices } from "@/services/AuthServices";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: {
                    label: "email",
                    type: "email",
                    placeholder: "jhonsmith2026@example.com"
                },
                password: {
                    label: "Password",
                    type: "password",
                    placeholder: "*********"
                }
            },

            async authorize(credentials) {
                const response = await authServices.signin(
                    credentials?.email ?? "",
                    credentials?.password ?? ""
                );

                if (response.message === "success") {
                    const payload = JSON.parse(
                        Buffer.from(response.token.split(".")[1], "base64url").toString()
                    );

                    return {
                        token: response.token,
                        ...response.user,
                        id: payload.id
                    };
                }

                return null;
            }
        })
    ],

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.accessToken = user.token;
                token.id = user.id;
            }

            return token;
        },

        async session({ session, token }) {
            session.accessToken = token.accessToken as string;

            if (session.user) {
                session.user.id = token.id as string;
            }

            return session;
        }
    },

    pages: {
        signIn: "/auth/signin"
    }
};