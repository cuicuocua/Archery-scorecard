# offline-outbox.test.js

## offline outbox
- The outbox is keyed per account: every entry point takes the signed-in user's id, so two archers sharing a device never replay each other's queued writes. Fixtures below use two distinct ids wherever that matters.

## outbox account scoping test
- The reason the key is scoped at all: on a shared device, one archer's queued writes used to be replayed under whoever signed in next, landing in the wrong account.

## applyPending test
- applyPending resolves normalize from the kind rather than taking it as an argument, so overlaid items come back normalized — a session gains its `stages` wrapper. Assertions below check the fields under test rather than the whole object.
