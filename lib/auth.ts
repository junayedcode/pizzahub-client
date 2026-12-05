import { APIError, betterAuth } from "better-auth";
import { createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { authDatabase } from "@/lib/mongodb";

export const auth = betterAuth({
  database: authDatabase,

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  user: {
    additionalFields: {
      // Role can be sent during sign up, but the create hook below
      // only allows "vendor" or "customer". Admin is never public.
      role: {
        type: "string",
        input: true,
        defaultValue: "customer",
      },
      phone: {
        type: "string",
        input: true,
        required: false,
      },
      businessName: {
        type: "string",
        input: true,
        required: false,
      },
      isBlocked: {
        type: "boolean",
        input: false,
        defaultValue: false,
      },
      subscriptionPlan: {
        type: "string",
        input: false,
        defaultValue: "free",
      },
      subscriptionStatus: {
        type: "string",
        input: false,
        defaultValue: "inactive",
      },
      subscriptionExpiresAt: {
        type: "string",
        input: false,
        required: false,
      },
      subscriptionCancelAtPeriodEnd: {
        type: "boolean",
        input: false,
        defaultValue: false,
      },
      stripeCustomerId: {
        type: "string",
        input: false,
        required: false,
      },
      stripeSubscriptionId: {
        type: "string",
        input: false,
        required: false,
      },
    },
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      // Password must have at least one uppercase and one lowercase letter.
      if (ctx.path === "/sign-up/email") {
        const password = ctx.body?.password;

        if (typeof password === "string") {
          const hasUppercase = /[A-Z]/.test(password);
          const hasLowercase = /[a-z]/.test(password);

          if (!hasUppercase || !hasLowercase) {
            throw new APIError("BAD_REQUEST", {
              message:
                "Password must contain at least one uppercase and one lowercase letter.",
            });
          }
        }
      }
    }),
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Public sign up can only create customer or vendor accounts.
          const safeRole = user.role === "vendor" ? "vendor" : "customer";

          return {
            data: {
              ...user,
              role: safeRole,
              isBlocked: false,
              subscriptionPlan: "free",
            },
          };
        },
      },

      update: {
        before: async (user) => {
          // Users must not be able to change their own role,
          // blocked status or subscription from profile settings.
          if (user.role !== undefined) {
            throw new APIError("BAD_REQUEST", {
              message: "Role cannot be changed from profile settings",
            });
          }

          if (user.isBlocked !== undefined) {
            throw new APIError("BAD_REQUEST", {
              message: "Blocked status cannot be changed from profile settings",
            });
          }

          if (user.subscriptionPlan !== undefined) {
            throw new APIError("BAD_REQUEST", {
              message:
                "Subscription plan cannot be changed from profile settings",
            });
          }
        },
      },
    },
  },

  plugins: [
    jwt({
      jwt: {
        expirationTime: "7d",
        definePayload: ({ user }) => ({
          role: user.role,
          email: user.email,
        }),
      },
    }),
    nextCookies(),
  ],
});
