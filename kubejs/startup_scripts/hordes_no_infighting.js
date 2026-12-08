// priority: 0
// Prevent mobs spawned by The Hordes from targeting or damaging each other.
// Note: In KubeJS 6 (1.20.1), ForgeEvents.onEvent must be registered in startup_scripts.

let _hordesCap = null
let _mobClass = null
let _playerClass = null
let _attackTargetMemory = null
let _initialized = false

function initHordeInfightingClasses() {
  if (_initialized) return
  _initialized = true
  try {
    const HordesCapabilities = Java.loadClass('net.smileycorp.hordes.common.capability.HordesCapabilities')
    _hordesCap = HordesCapabilities.HORDESPAWN
    _mobClass = Java.loadClass('net.minecraft.world.entity.Mob')
    _playerClass = Java.loadClass('net.minecraft.world.entity.player.Player')
    const MemoryModuleType = Java.loadClass('net.minecraft.world.entity.ai.memory.MemoryModuleType')
    _attackTargetMemory = MemoryModuleType.ATTACK_TARGET
  } catch (e) {
    console.error('[hordes_no_infighting] Failed to load classes: ' + e)
  }
}

function isHordeMob(entity) {
  if (!entity || !_hordesCap) return false
  if (_playerClass && entity instanceof _playerClass) return false
  try {
    const opt = entity.getCapability(_hordesCap).resolve()
    return opt.isPresent() && opt.get().isHordeSpawned()
  } catch (e) {
    return false
  }
}

function clearIfTargetingVictim(attacker, victim) {
  if (!_mobClass || !(attacker instanceof _mobClass)) return
  try {
    const curTarget = attacker.getTarget()
    if (curTarget && curTarget.equals(victim)) {
      attacker.setTarget(null)
    }
  } catch (e) {}
  try {
    if (_attackTargetMemory) {
      const brain = attacker.getBrain()
      if (brain && brain.hasMemoryValue(_attackTargetMemory)) {
        const memOpt = brain.getMemory(_attackTargetMemory)
        if (memOpt.isPresent() && memOpt.get().equals(victim)) {
          brain.eraseMemory(_attackTargetMemory)
        }
      }
    }
  } catch (e) {}
}

// 1. Block horde mobs from acquiring other horde mobs as attack targets
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingChangeTargetEvent', event => {
  initHordeInfightingClasses()
  if (!_hordesCap) return

  const entity = event.getEntity()
  const newTarget = event.getNewTarget()
  if (!entity || !newTarget) return
  if (entity.level().isClientSide()) return
  if (_playerClass && (newTarget instanceof _playerClass || entity instanceof _playerClass)) return

  if (isHordeMob(entity) && isHordeMob(newTarget)) {
    if (_mobClass && entity instanceof _mobClass && isHordeMob(entity.getTarget())) {
      event.setNewTarget(null)
    } else {
      event.setCanceled(true)
    }
  }
})

// 2. Block friendly-fire damage (stray gunfire, AoE, explosions, melee) between horde mobs
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingAttackEvent', event => {
  initHordeInfightingClasses()
  if (!_hordesCap) return

  const victim = event.getEntity()
  const source = event.getSource()
  if (!victim || !source) return
  if (victim.level().isClientSide()) return

  const attacker = source.getEntity()
  if (!attacker || victim.equals(attacker)) return
  if (_playerClass && (victim instanceof _playerClass || attacker instanceof _playerClass)) return

  if (isHordeMob(victim) && isHordeMob(attacker)) {
    event.setCanceled(true)
    clearIfTargetingVictim(attacker, victim)
  }
})

console.info('[hordes_no_infighting] Loaded Horde mob anti-infighting hooks')
