# Moderation

| Check | Known behavior |
| --- | --- |
| Anti-spam | Five messages within five seconds. |
| Flood protection | Three identical messages within ten seconds. |
| Discord invitations | Checks messages for Discord invite links. |
| Mentions | Checks messages for mentions. The mention limits and types covered are unverified. |
| Text moderation | Uses OpenAI’s `omni-moderation-latest` model to classify message text. |

The bot can delete a message and issue a warning when a moderation check triggers. The action taken by each check and how warnings are delivered still need confirmation.

## Staff exemptions

Staff exemptions are supported. Which permissions or roles qualify, and which checks each exemption bypasses, still need confirmation.
