
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { APIError, betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URL as string);
const db = client.db("pizzahub-client");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),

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
      role: {
        type: "string",
        input: false,
        defaultValue: "customer",
      },
      phone: {
        type: "string",
        input: true,
        required: false,
      },
      isBlocked: {
        type: "boolean",
        input: false,
        defaultValue: false,
      },
    },
  },

  databaseHooks: {
  user: {
    create: {
      before: async (user) => {
        return {
          data: {
            ...user,
            role: "customer",
            isBlocked: false,
          },
        };
      },
    },

    update: {
      before: async (user) => {
        if (
          user.role !== undefined &&
          user.role !== "admin" &&
          user.role !== "customer"
        ) {
          throw new APIError("BAD_REQUEST", {
            message: "Invalid user role",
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
