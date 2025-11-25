# Security Policy

## 🔒 Reporting Security Vulnerabilities

If you discover a security vulnerability in Medical AI Assistant, please report it responsibly:

1. **DO NOT** create a public GitHub issue
2. Email the maintainers directly with details
3. Include steps to reproduce the vulnerability
4. Allow time for the issue to be addressed before public disclosure

## 🛡️ Security Best Practices

### API Keys
- Never commit API keys to the repository
- Use environment variables for sensitive data
- Rotate API keys regularly
- Keep `.env` files in `.gitignore`

### Data Handling
- No user data is stored by default
- Chat history is client-side only
- No personal health information (PHI) is transmitted beyond the session

### Dependencies
- Regularly update dependencies
- Monitor for security advisories
- Use `npm audit` to check for vulnerabilities

## ⚠️ Medical Safety

This application provides **informational content only**:
- Does not store medical records
- Does not provide diagnoses
- Does not prescribe treatments
- Always directs users to healthcare professionals

## 🔄 Updates

Security updates will be released as soon as possible after a vulnerability is confirmed.

## 📋 Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |

## 🙏 Responsible Disclosure

We appreciate responsible disclosure of security issues. Contributors who report valid security vulnerabilities will be acknowledged in release notes (unless they prefer to remain anonymous).
