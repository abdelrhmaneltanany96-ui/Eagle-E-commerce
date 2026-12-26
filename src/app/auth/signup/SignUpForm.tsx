"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Eye,
    EyeOff,
    Mail,
    Lock,
    User,
    Phone,
    ArrowRight,
    ShoppingBag,
    ShieldCheck,
} from "lucide-react";
import * as zod from "zod";
import { schema } from "@/schemas/SignUpSchema";
import { authServices } from "@/services/AuthServices";

type SignUpData = zod.infer<typeof schema>;

export default function SignUpPage() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [showRePassword, setShowRePassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignUpData>({
        resolver: zodResolver(schema),
    });

    async function onSubmit(data: SignUpData) {
        setLoading(true);
        setErrorMessage("");

        try {
            const response = await authServices.signup(data);

            if (response.message === "success") {
                router.push("/auth/signin");
            } else {
                setErrorMessage(response.message || "Something went wrong");
            }
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-[calc(100svh-80px)] bg-[#fafaf8]">
            <div className="mx-auto w-full max-w-7xl">
                <div className="grid min-h-[calc(100svh-80px)] lg:grid-cols-2">

                    {/* LEFT SIDE - BRANDING */}
                    <section className="relative hidden overflow-hidden bg-[#20322a] lg:flex lg:flex-col lg:justify-between lg:p-14 xl:p-20">

                        {/* Decorative Background */}
                        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#63893d]/20 blur-3xl" />
                        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#63893d]/20 blur-3xl" />

                        {/* Logo */}
                        <div className="relative z-10">
                            <Link href="/" className="inline-flex items-center gap-3">
                                <span className="flex size-9 items-center justify-center overflow-hidden rounded-xl bg-[#20322a]">
                                    <img
                                        src="/favicon.ico"
                                        alt="Eagle Logo"
                                        className="size-10 object-cover"
                                    />
                                </span>

                                <span className="text-2xl font-bold tracking-[0.2em] text-white">
                                    EAGLE.
                                </span>
                            </Link>
                        </div>

                        {/* Main Content */}
                        <div className="relative z-10 flex max-w-lg flex-1 flex-col justify-center py-10">

                            <p className="mb-5 text-xs font-bold tracking-[0.3em] text-[#a5c77b]">
                                JOIN THE EAGLE COMMUNITY
                            </p>

                            <h1 className="text-5xl font-semibold leading-[1.2] tracking-tight text-white xl:text-6xl">
                                Your Journey
                                <br />
                                Starts Here,
                                <br />
                                <span className="text-[#a5c77b]">
                                    Shop With Us.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-md text-sm leading-8 text-white/60">
                                Create your account and discover a world of
                                carefully selected products designed to make
                                your everyday shopping experience simple,
                                enjoyable, and inspiring.
                            </p>

                            {/* Feature Cards */}
                            <div className="mt-12 grid grid-cols-2 gap-4">

                                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                                    <ShoppingBag className="mb-4 h-6 w-6 text-[#a5c77b]" />

                                    <h3 className="text-sm font-semibold text-white">
                                        Quality Products
                                    </h3>

                                    <p className="mt-2 text-xs leading-6 text-white/50">
                                        Carefully selected for you.
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                                    <ShieldCheck className="mb-4 h-6 w-6 text-[#a5c77b]" />

                                    <h3 className="text-sm font-semibold text-white">
                                        Secure Shopping
                                    </h3>

                                    <p className="mt-2 text-xs leading-6 text-white/50">
                                        A smooth shopping experience.
                                    </p>
                                </div>

                            </div>
                        </div>
                    </section>

                    {/* RIGHT SIDE - SIGN UP */}
                    <section className="flex min-h-full items-center justify-center px-6 py-12 sm:px-10 lg:px-14">

                        <div className="w-full max-w-md">

                            {/* Mobile Logo */}
                            <Link
                                href="/"
                                className="mb-12 flex items-center justify-center gap-3 lg:hidden"
                            >
                                <span className="flex size-9 items-center justify-center overflow-hidden rounded-xl bg-[#20322a]">
                                    <img
                                        src="/favicon.ico"
                                        alt="Eagle Logo"
                                        className="size-10 object-cover"
                                    />
                                </span>

                                <span className="text-xl font-bold tracking-[0.2em] text-[#20322a]">
                                    EAGLE.
                                </span>
                            </Link>

                            {/* Heading */}
                            <div className="mb-10">
                                <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#63893d]">
                                    YOUR ACCOUNT
                                </p>

                                <h2 className="text-4xl font-semibold tracking-tight text-[#20322a]">
                                    Create Account
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-[#899083]">
                                    Sign up and start discovering amazing products.
                                </p>
                            </div>

                            {/* Form */}
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                className="space-y-5"
                            >

                                {/* Name */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-2 block text-sm font-semibold text-[#20322a]"
                                    >
                                        Full Name
                                    </label>

                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#899083]" />

                                        <input
                                            id="name"
                                            type="text"
                                            placeholder="Enter your name"
                                            autoComplete="name"
                                            {...register("name")}
                                            className="h-14 w-full rounded-xl border border-[#e7eadf] bg-white pl-12 pr-4 text-sm text-[#20322a] outline-none transition-all placeholder:text-[#b0b5aa] focus:border-[#63893d] focus:ring-4 focus:ring-[#63893d]/10"
                                        />
                                    </div>

                                    {errors.name && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-semibold text-[#20322a]"
                                    >
                                        Email Address
                                    </label>

                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#899083]" />

                                        <input
                                            id="email"
                                            type="email"
                                            placeholder="name@example.com"
                                            autoComplete="email"
                                            {...register("email")}
                                            className="h-14 w-full rounded-xl border border-[#e7eadf] bg-white pl-12 pr-4 text-sm text-[#20322a] outline-none transition-all placeholder:text-[#b0b5aa] focus:border-[#63893d] focus:ring-4 focus:ring-[#63893d]/10"
                                        />
                                    </div>

                                    {errors.email && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                {/* Phone */}
                                <div>
                                    <label
                                        htmlFor="phone"
                                        className="mb-2 block text-sm font-semibold text-[#20322a]"
                                    >
                                        Phone Number
                                    </label>

                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#899083]" />

                                        <input
                                            id="phone"
                                            type="tel"
                                            placeholder="Enter your phone number"
                                            autoComplete="tel"
                                            {...register("phone")}
                                            className="h-14 w-full rounded-xl border border-[#e7eadf] bg-white pl-12 pr-4 text-sm text-[#20322a] outline-none transition-all placeholder:text-[#b0b5aa] focus:border-[#63893d] focus:ring-4 focus:ring-[#63893d]/10"
                                        />
                                    </div>

                                    {errors.phone && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.phone.message}
                                        </p>
                                    )}
                                </div>

                                {/* Password */}
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-2 block text-sm font-semibold text-[#20322a]"
                                    >
                                        Password
                                    </label>

                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#899083]" />

                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Enter your password"
                                            autoComplete="new-password"
                                            {...register("password")}
                                            className="h-14 w-full rounded-xl border border-[#e7eadf] bg-white pl-12 pr-12 text-sm text-[#20322a] outline-none transition-all placeholder:text-[#b0b5aa] focus:border-[#63893d] focus:ring-4 focus:ring-[#63893d]/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899083] transition-colors hover:text-[#63893d]"
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? (
                                                <EyeOff size={19} />
                                            ) : (
                                                <Eye size={19} />
                                            )}
                                        </button>
                                    </div>

                                    {errors.password && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.password.message}
                                        </p>
                                    )}
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <label
                                        htmlFor="rePassword"
                                        className="mb-2 block text-sm font-semibold text-[#20322a]"
                                    >
                                        Confirm Password
                                    </label>

                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#899083]" />

                                        <input
                                            id="rePassword"
                                            type={showRePassword ? "text" : "password"}
                                            placeholder="Confirm your password"
                                            autoComplete="new-password"
                                            {...register("rePassword")}
                                            className="h-14 w-full rounded-xl border border-[#e7eadf] bg-white pl-12 pr-12 text-sm text-[#20322a] outline-none transition-all placeholder:text-[#b0b5aa] focus:border-[#63893d] focus:ring-4 focus:ring-[#63893d]/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowRePassword(!showRePassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899083] transition-colors hover:text-[#63893d]"
                                            aria-label={showRePassword ? "Hide password" : "Show password"}
                                        >
                                            {showRePassword ? (
                                                <EyeOff size={19} />
                                            ) : (
                                                <Eye size={19} />
                                            )}
                                        </button>
                                    </div>

                                    {errors.rePassword && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.rePassword.message}
                                        </p>
                                    )}
                                </div>

                                {/* Error Message */}
                                {errorMessage && (
                                    <p
                                        role="alert"
                                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                                    >
                                        {errorMessage}
                                    </p>
                                )}

                                {/* Sign Up Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#63893d] text-sm font-semibold text-white shadow-lg shadow-[#63893d]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#527532] hover:shadow-xl hover:shadow-[#63893d]/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
                                >
                                    {loading ? "Creating Account..." : "Sign Up"}

                                    {!loading && (
                                        <ArrowRight
                                            size={18}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    )}
                                </button>

                            </form>

                            {/* Sign In */}
                            <div className="mt-9 text-center">
                                <p className="text-sm text-[#899083]">
                                    Already have an account?{" "}
                                    <Link
                                        href="/auth/signin"
                                        className="font-semibold text-[#63893d] transition-colors hover:text-[#20322a]"
                                    >
                                        Sign In
                                    </Link>
                                </p>
                            </div>

                            {/* Bottom Note */}
                            <div className="mt-12 border-t border-[#e7eadf] pt-6 text-center">
                                <p className="text-[11px] tracking-wide text-[#a0a69a]">
                                    YOUR EVERYDAY SHOPPING EXPERIENCE STARTS HERE.
                                </p>
                            </div>

                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}