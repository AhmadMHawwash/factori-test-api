# Changelog

## Unreleased

- Requests with a method other than GET or HEAD now get 405 with `{"error":"method not allowed"}` and `Allow: GET, HEAD`, instead of being answered as if they were a GET.
