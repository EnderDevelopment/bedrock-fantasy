import { world, system } from "@minecraft/server";

// Ability definitions: item used -> effect granted
const ABILITIES = {
  "minecraft:feather": {
    name: "Dash",
    cooldown: 8, // seconds
    apply(player) {
      const view = player.getViewDirection();
      player.applyKnockback(view.x, view.z, 3, 0.4);
      player.addEffect("speed", 100, { amplifier: 2, showParticles: true });
      player.onScreenDisplay.setActionBar("§bDash activated!");
    }
  },
  "minecraft:rabbits_foot": {
    name: "High Jump",
    cooldown: 12,
    apply(player) {
      player.addEffect("jump_boost", 200, { amplifier: 4, showParticles: true });
      player.onScreenDisplay.setActionBar("§aHigh Jump activated!");
    }
  },
  "minecraft:ghast_tear": {
    name: "Regeneration",
    cooldown: 30,
    apply(player) {
      player.addEffect("regeneration", 200, { amplifier: 1, showParticles: true });
      player.onScreenDisplay.setActionBar("§dRegeneration activated!");
    }
  },
  "minecraft:blaze_powder": {
    name: "Strength",
    cooldown: 45,
    apply(player) {
      player.addEffect("strength", 300, { amplifier: 2, showParticles: true });
      player.onScreenDisplay.setActionBar("§cStrength activated!");
    }
  },
  "minecraft:prismarine_shard": {
    name: "Water Breathing",
    cooldown: 60,
    apply(player) {
      player.addEffect("water_breathing", 600, { amplifier: 0, showParticles: true });
      player.onScreenDisplay.setActionBar("§3Water Breathing activated!");
    }
  }
};

const TicksPerSecond = 20;
const cooldowns = new Map(); // playerId -> { itemId: ticksRemaining }

function getPlayerCooldowns(playerId) {
  if (!cooldowns.has(playerId)) cooldowns.set(playerId, {});
  return cooldowns.get(playerId);
}

// Count down cooldowns every second
system.runInterval(() => {
  for (const [, cds] of cooldowns) {
    for (const id of Object.keys(cds)) {
      cds[id] = Math.max(0, cds[id] - TicksPerSecond);
    }
  }
}, TicksPerSecond);

world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  if (!player || player.typeId !== "minecraft:player") return;

  const ability = ABILITIES[event.itemStack.typeId];
  if (!ability) return;

  const cds = getPlayerCooldowns(player.id);
  const remaining = cds[event.itemStack.typeId] || 0;

  if (remaining > 0) {
    player.onScreenDisplay.setActionBar(
      `§7${ability.name} on cooldown: §f${Math.ceil(remaining / TicksPerSecond)}s`
    );
    return;
  }

  try {
    ability.apply(player);
    cds[event.itemStack.typeId] = ability.cooldown * TicksPerSecond;
  } catch (e) {
    player.onScreenDisplay.setActionBar("§cAbility failed: " + e.message);
  }
});

world.sendMessage("§6[Habilidades]§r Loaded! Hold a feather, rabbit's foot, ghast tear, blaze powder or prismarine shard and use it.");
