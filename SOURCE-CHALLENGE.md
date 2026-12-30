# SOURCE: Trust me, bro.

The public feature lives at /editors-desk. The four deliberately inaccurate AI-drafted examples are teaching scenarios. Each has a short source excerpt, a paraphrase, a specific correction and a link to the original. Readers make a decision before seeing the evidence. No reader choices are collected.

The original audit script and cache remain in scripts/editor_audit.py and content/editorial/audit.json for internal use. The public page no longer displays the sentence inventory.

## Optional source analysis

Set GEMINI_API_KEY in Vercel server environment variables to enable the own-claim form. Without a key the form explains that live analysis is unavailable. The endpoint fetches only fixed, curated source URLs from check-sources.json, selects relevant passages and asks Gemini to compare the claim with those passages. It validates the response and requires any quoted evidence to occur in the retrieved text. Retrieval or model failures return an explicit error. The model's judgement is provisional and may miss context. No arbitrary URLs are accepted. Submitted claims are sent to Google for analysis, so use public claims only. Configure provider quotas and deployment rate limits before broad use. Model calls may incur charges.

The API does not independently establish truth beyond the selected source. Check the original source and its date before publication. Source excerpts in the prepared scenarios were checked against the linked publications.
