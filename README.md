<a href="https://chat.vercel.ai/">
  <img alt="Next.js 14 and App Router-ready AI chatbot." src="app/(chat)/opengraph-image.png">
  <h1 align="center">Chat SDK</h1>
</a>

<p align="center">
    Chat SDK is a free, open-source template built with Next.js and the AI SDK that helps you quickly build powerful chatbot applications.
</p>

<p align="center">
  <a href="https://chat-sdk.dev"><strong>Read Docs</strong></a> ·
  <a href="#features"><strong>Features</strong></a> ·
  <a href="#model-providers"><strong>Model Providers</strong></a> ·
  <a href="#deploy-your-own"><strong>Deploy Your Own</strong></a> ·
  <a href="#running-locally"><strong>Running locally</strong></a>
</p>
<br/>

## Features

- [Next.js](https://nextjs.org) App Router
  - Advanced routing for seamless navigation and performance
  - React Server Components (RSCs) and Server Actions for server-side rendering and increased performance
- [AI SDK](https://sdk.vercel.ai/docs)
  - Unified API for generating text, structured objects, and tool calls with LLMs
  - Hooks for building dynamic chat and generative user interfaces
  - Supports xAI (default), OpenAI, Fireworks, and other model providers
- [shadcn/ui](https://ui.shadcn.com)
  - Styling with [Tailwind CSS](https://tailwindcss.com)
  - Component primitives from [Radix UI](https://radix-ui.com) for accessibility and flexibility
- Data Persistence
  - [Neon Serverless Postgres](https://vercel.com/marketplace/neon) for saving chat history and user data
  - [Vercel Blob](https://vercel.com/storage/blob) for efficient file storage
- [Auth.js](https://authjs.dev)
  - Simple and secure authentication

## Model Providers

This template ships with [xAI](https://x.ai) `grok-2-1212` as the default chat model. However, with the [AI SDK](https://sdk.vercel.ai/docs), you can switch LLM providers to [OpenAI](https://openai.com), [Anthropic](https://anthropic.com), [Cohere](https://cohere.com/), and [many more](https://sdk.vercel.ai/providers/ai-sdk-providers) with just a few lines of code.

## Deploy Your Own

You can deploy your own version of the Next.js AI Chatbot to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fvercel%2Fai-chatbot&env=AUTH_SECRET&envDescription=Learn+more+about+how+to+get+the+API+Keys+for+the+application&envLink=https%3A%2F%2Fgithub.com%2Fvercel%2Fai-chatbot%2Fblob%2Fmain%2F.env.example&demo-title=AI+Chatbot&demo-description=An+Open-Source+AI+Chatbot+Template+Built+With+Next.js+and+the+AI+SDK+by+Vercel.&demo-url=https%3A%2F%2Fchat.vercel.ai&products=%5B%7B%22type%22%3A%22integration%22%2C%22protocol%22%3A%22ai%22%2C%22productSlug%22%3A%22grok%22%2C%22integrationSlug%22%3A%22xai%22%7D%2C%7B%22type%22%3A%22integration%22%2C%22protocol%22%3A%22storage%22%2C%22productSlug%22%3A%22neon%22%2C%22integrationSlug%22%3A%22neon%22%7D%2C%7B%22type%22%3A%22integration%22%2C%22protocol%22%3A%22storage%22%2C%22productSlug%22%3A%22upstash-kv%22%2C%22integrationSlug%22%3A%22upstash%22%7D%2C%7B%22type%22%3A%22blob%22%7D%5D)

## Running locally

You will need to use the environment variables [defined in `.env.example`](.env.example) to run Next.js AI Chatbot. It's recommended you use [Vercel Environment Variables](https://vercel.com/docs/projects/environment-variables) for this, but a `.env` file is all that is necessary.

> Note: You should not commit your `.env` file or it will expose secrets that will allow others to control access to your various AI and authentication provider accounts.

1. Install Vercel CLI: `npm i -g vercel`
2. Link local instance with Vercel and GitHub accounts (creates `.vercel` directory): `vercel link`
3. Download your environment variables: `vercel env pull`

```bash
pnpm install
pnpm dev
```

Your app template should now be running on [localhost:3000](http://localhost:3000).



Conversation Summary
Guest User Removal : Completely removed guest user functionality from the AI chatbot application, requiring all users to authenticate before accessing the system

Authentication Flow Fix : Fixed redirect loops in middleware by properly handling login/register page access for unauthenticated users

API Integration Issues : Struggled with connecting Liara AI API to the Next.js chatbot, encountering multiple request format and streaming response problems

TypeScript Errors : Resolved various TypeScript compilation errors in chat components and provider configurations

Files and Code Summary
app/(auth)/auth.ts : Removed guest provider, UserType enum, and simplified authentication to only support regular users

lib/constants.ts : Removed guestRegex pattern used for guest user identification

lib/db/queries.ts : Removed createGuestUser function that created temporary guest accounts

middleware.ts : Fixed redirect logic to send unauthenticated users to /login instead of /api/auth/guest, preventing redirect loops

components/sidebar-user-nav.tsx : Removed guest user detection and always shows "Sign out" for authenticated users

lib/ai/entitlements.ts : Converted from user-type-based entitlements to single defaultEntitlements object

lib/ai/providers.ts : Configured Liara OpenAI provider with custom fetch function to transform API requests, using model "openai/gpt-4o-mini:online"

components/chat.tsx : Modified useChat hook configuration to properly format requests for the chat API endpoint

app/(chat)/api/chat/route.ts : Added debug logging to troubleshoot request body validation issues

Key Insights
User Authentication : Application now requires mandatory authentication - no guest access allowed

API Provider : Using Liara AI service instead of direct OpenAI, requiring custom request transformation

Request Format Issues : useChat hook from @ai-sdk/react sends different format than expected by the API schema

Streaming Problems : API calls return 400 errors due to schema validation failures, preventing streaming responses from working

Debug Approach : Added extensive console logging to track request/response flow and identify transformation issues

Most Recent Topic
Topic : Fixing streaming chat responses with Liara AI API integration
Progress : Successfully configured Liara provider and removed guest users, but chat requests still fail with 400 errors due to request body format mismatch between useChat hook and API schema expectations
Tools Used :
fsReplace : Modified chat.tsx multiple times to fix useChat configuration, added custom fetch function with request transformation

fsRead : Examined chat route, schema, and related files to understand expected request format

fsWrite : Completely rewrote chat.tsx to resolve TypeScript errors and improve request handling

executeBash : Tested Liara API directly with curl to verify it works and returns streaming responses

Current Issue : useChat still sends format with "messages" array and "trigger" field, but API expects "message" object, "selectedChatModel", and "selectedVisibilityType" fields

Conversation history has been compacted successfully!