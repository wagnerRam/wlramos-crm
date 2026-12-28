# Architecture — WLRamos CRM

## High-level structure

```text
src/
  app/                 Next.js routes and layouts
  components/          Reusable UI components
  features/             Domain modules
    dashboard/
    companies/
    prospecting/
    proposals/
    conversations/
    pipeline/
    documents/
    ai/
  lib/
    supabase/           Supabase clients and helpers
    openai/             Server-side OpenAI integration
    validations/        Shared schemas
  server/
    actions/             Server actions / application use cases
    services/            Business services
```

## Trust boundaries

- Browser: presentation, user interaction, and authenticated requests.
- Next.js server: authorization, business rules, provider integrations, and AI orchestration.
- Supabase: persistent data with RLS policies.
- OpenAI: model inference through server-side API calls.

The model must not receive database credentials. AI capabilities are exposed as narrowly scoped server-side tools. Each tool validates input, checks the authenticated user's permissions, records relevant activity, and returns only the data needed for the task.

## AI approval model

### May run automatically
- Read authorized CRM records.
- Summarize and classify information.
- Analyze prospect data from permitted sources.
- Prepare proposal and message drafts.
- Produce preliminary reports for user review.

### Requires explicit approval
- Send a proposal, email, or message.
- Change important commercial records or stages.
- Trigger an external action with business impact.

### Not allowed
- Delete CRM records through AI actions.
- Bypass authorization, provider permissions, or audit requirements.

## Suggested AI persistence

- `ai_conversations`
- `ai_messages`
- `ai_tool_calls`
- `ai_knowledge`
- `ai_approvals`
- `ai_usage`
- `ai_tasks`
- `ai_settings`

These are architectural candidates, not migrations applied to a database yet.
