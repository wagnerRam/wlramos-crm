# Development Guidelines

## Product
WLRamos CRM is one integrated commercial platform. WLRamos AI is a native module, not a separate product.

## Engineering
- Use Next.js App Router, TypeScript, and Tailwind CSS.
- Prefer small, focused components and server-side data access.
- Validate all external input with schemas (Zod).
- Keep secrets on the server. Never expose service-role keys or OpenAI API keys to client bundles.
- Use Supabase Row Level Security for user-scoped data.
- Route AI tool calls through authenticated, server-side application functions.
- Require explicit approval before sending external communications or executing consequential commercial actions.
- Do not implement destructive AI actions such as deleting customer records.
- Respect third-party API terms, permissions, rate limits, and privacy requirements.

## Quality
- Keep UI responsive and accessible.
- Handle loading, empty, and error states.
- Do not claim an integration works until it is configured and tested.
- Update documentation when architecture or environment variables change.
