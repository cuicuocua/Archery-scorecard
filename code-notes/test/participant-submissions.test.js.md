# participant-submissions.test.js

## participant-submissions test
- Two silent-failure bugs lived here. Both are asserted against below: a submission that is thrown away used to leave no trace, so the archer's phone kept saying "inviato" for a score that was never recorded.

## participant marker test
- The marker shares the object with participant ids, because the SQL function merges new submissions in by id. It must never be counted as an archer, or one re-submission would look like two and reconcile against itself.
