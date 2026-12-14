# Student sign in and sign up

- Keep the established NEB Notes Nepal light theme: white surfaces, #1D1D1F text, green #2E7D32 actions, and #E5E5EA borders. Do not apply the generated indigo/orange or dark auth palette.
- Keep the existing Firebase email/password, Google sign-in, Turnstile, verification, role redirect, return URL sanitization, and signup profile flows. This page is a visual layer over those actual handlers.
- Use visible labels, appropriate autocomplete, keyboard focus, inline errors, retained form values, disabled/loading feedback, and password manager paste support.
- Keep student registration public only for students. Never expose an admin registration path.
- Reuse the compact card/clear hierarchy from the reference only where it supports the real flow. Omit tilt, beams, fake verification, testimonials, and decorative animation.
- At 375px, stack content with comfortable gutters and 44px-class controls. Honor reduced motion and keep error/help text visible.
