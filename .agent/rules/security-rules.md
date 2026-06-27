# Security Rules

- Never commit secrets, raw tokens, cookies, private keys, or customer data.
- Read base URL and app name from environment/config.
- Attach auth tokens only through the shared API client.
- Clear session on `401` responses.
- Check permissions through `src/config/permission.config.ts` and `usePermission`.
- Dangerous mutations must be confirmed before execution.
- Do not hardcode privileged role checks inside components when a permission key exists.
