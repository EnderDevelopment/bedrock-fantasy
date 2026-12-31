# BedrockFantasy - Abilities Add-on for Minecraft Bedrock

BedrockFantasy is a Minecraft Bedrock Edition add-on (behavior pack with scripts) that gives players active special abilities triggered by everyday items, each with its own cooldown timer. Hold a feather, rabbit's foot, ghast tear, blaze powder or prismarine shard and use it to unleash a Dash, High Jump, Regeneration, Strength or Water Breathing effect, with on-screen feedback and cooldown messages so the powers feel balanced in survival or minigame worlds. The add-on is built on the official `@minecraft/server` Script API, so it works on any modern Bedrock version without cheats or experimental toggles.

## Abilities

| Item | Ability | Effect | Cooldown |
|------|---------|--------|----------|
| Feather | Dash | Strong forward dash + Speed II | 8s |
| Rabbit's Foot | High Jump | Jump Boost V | 12s |
| Ghast Tear | Regeneration | Regeneration II | 30s |
| Blaze Powder | Strength | Strength III | 45s |
| Prismarine Shard | Water Breathing | Water Breathing | 60s |

## Install

1. Download or build the project to obtain the `.mcaddon` (or `.mcpack`) file.
2. Open the file on any device with Minecraft Bedrock Edition; Minecraft will import the pack automatically.
3. Open the world settings, go to Behavior Packs and activate BedrockFantasy for your world.
4. Load the world. A chat message confirms the add-on is loaded.

No experimental features or cheats are required.

## Use

1. Obtain one of the ability items (feather, rabbit's foot, ghast tear, blaze powder, prismarine shard).
2. Hold the item in your hand.
3. Use it (right click on PC, long press on mobile/console) to activate the ability.
4. If the ability is on cooldown, an action bar message shows the remaining seconds.
5. Wait for the cooldown (cooldowns reset when the world reloads) and use the item again.

## Notes

- Scripts use the stable `@minecraft/server` Script API version 2.9.0; minimum engine version 1.26.40.
- Ability definitions are easy to edit in `scripts/main.js` to change effects or cooldowns.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/b30dc5e2-e651-45c4-9f12-61fe8eb4b4c4?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=b30dc5e2-e651-45c4-9f12-61fe8eb4b4c4
