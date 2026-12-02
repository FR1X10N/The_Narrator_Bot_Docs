# Privacy

**Draft for maintainer review.**

The Narrator processes Discord messages for moderation. When the OpenAI text moderation check runs, message text is sent to OpenAI’s API for classification with `omni-moderation-latest`. A moderation check can lead to message removal or a warning.

## To confirm before adoption

- Which messages are submitted to OpenAI and whether any additional fields are sent.
- Which moderation logs or records are kept, who can access them, and how long they are retained.
- Which retention settings apply to the bot’s OpenAI API usage.
- The operator’s identity, the privacy contact, and how people can submit data requests.
- Whether the documentation host collects visitor data and which practices apply.

See [OpenAI’s moderation documentation](https://platform.openai.com/docs/guides/moderation) for information about the classifier.
