import * as zod from "zod";

export const schema = zod.object({
    name: zod
        .string()
        .trim()
        .nonempty("Name is required")
        .min(2, "Name must be at least 2 characters")
        .max(20, "Name must not exceed 20 characters"),

    email: zod
        .string()
        .trim()
        .nonempty("Email is required")
        .regex(
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email address"
        ),

    password: zod
        .string()
        .nonempty("Password is required")
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Z]/, "Password must contain an uppercase letter")
        .regex(/[a-z]/, "Password must contain a lowercase letter")
        .regex(/[0-9]/, "Password must contain a number")
        .regex(/[^A-Za-z0-9\s]/, "Password must contain a special character"),

    rePassword: zod
        .string()
        .nonempty("Confirm password is required"),

    phone: zod
        .string()
        .nonempty("Phone number is required"),

}).refine(
    (data) => data.password === data.rePassword,
    {
        message: "Passwords do not match",
        path: ["rePassword"],
    }
);