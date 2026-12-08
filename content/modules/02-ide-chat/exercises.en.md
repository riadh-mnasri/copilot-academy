## Rewrite a vague request

Rewrite "improve this code" to get a useful result on a VAT calculation function open in the editor.

<!-- solution -->
Select the function, then: "In #selection, handle the 0%, 5.5%, 10% and 20% rates, reject an unknown rate with an explicit error, and add the matching tests. Existing tests must stay green." Ask mode to discuss, Agent mode to apply and run the tests.

## Pick the mode

You must add a "delivery date" field that touches the API, the database and the UI. Describe the sequence of modes.

<!-- solution -->
Plan first: ask for a plan listing the files touched, the migration and the tests. Review and fix the plan. Then switch to Agent with that plan, accepting each command after reading it. Finish with a review of the full diff before committing.
