# Changelog

## Unreleased

- Requests with a method other than GET, HEAD or OPTIONS now get 405 with `{"error":"method not allowed"}` and `Allow: GET, HEAD, OPTIONS`, instead of being answered as if they were a GET.
- OPTIONS now gets 204 with no body and `Allow: GET, HEAD, OPTIONS`.
