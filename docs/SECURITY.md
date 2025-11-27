# Security Considerations

## Authentication

- Signature-based authentication
- 24-hour session expiration
- Nonce-based replay protection

## Data Storage

- LocalStorage for session data
- No sensitive data in localStorage
- Client-side only storage

## Best Practices

- Never store private keys
- Validate all user input
- Use secure RPC endpoints
- Implement rate limiting
