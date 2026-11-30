# auth-ui.test.js

## AuthGate error branch test
- It used to collapse every sign-in failure into "Email o password errati", including a request that never left the device. On a range with no signal that told a scorer their password was wrong and sent them looking for the wrong fix on competition morning.

## stubAuth
- supabase-js posts to /auth/v1/token, not /rpc/*, so route on the path.
