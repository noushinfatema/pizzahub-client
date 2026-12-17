import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const uri = process.env.MONGODB_URI as string;

const globalForMongo = globalThis as unknown as {
  _mongoClient?: MongoClient;
};

if (!globalForMongo._mongoClient) {
  globalForMongo._mongoClient = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });
}

const client = globalForMongo._mongoClient;
await client.connect();
const db = client.db("pizzahubDB");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  baseURL: process.env.BETTER_AUTH_URL as string ,
  trustedOrigins: [  
  "http://localhost:3000",
  "https://pizzahub-sage.vercel.app",
  "https://pizzahub-frontend-ggda9cmkx-personal-team-7178.vercel.app",
  "https://*.vercel.app",

  ],
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
        prompt: "select_account", 
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  plugins: [
    jwt({
      jwt: {
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          name: user.name,
        }),
      },
    }),
  ],
});
