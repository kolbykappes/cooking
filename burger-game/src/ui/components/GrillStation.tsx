import { useGameStore } from '../../state/useGameStore';
import { COOK_TIME_READY, COOK_TIME_BURNT } from '../../game/config';
import type { PattyState } from '../../game/types';

const PATTY_EMOJI: Record<PattyState, string> = {
  empty: '⬜',
  raw: '🥩',
  cooking: '🍳',
  ready: '✅',
  burnt: '🔥',
};

const PATTY_LABEL: Record<PattyState, string> = {
  empty: 'Empty — Tap to cook',
  raw: 'Raw',
  cooking: 'Cooking...',
  ready: 'Ready! Tap to pull',
  burnt: 'Burnt! Tap to toss',
};

export function GrillStation() {
  const grillSlots = useGameStore(s => s.kitchen.grillSlots);
  const tapGrillSlot = useGameStore(s => s.tapGrillSlot);

  return (
    <div className="grill-station">
      <div className="grill-station__label">🔥 GRILL</div>
      <div className="grill-station__slots">
        {grillSlots.map(slot => {
          const cookProgress =
            slot.state === 'cooking'
              ? Math.min(1, slot.cookTime / COOK_TIME_READY)
              : slot.state === 'ready'
              ? Math.min(1, (slot.cookTime - COOK_TIME_READY) / (COOK_TIME_BURNT - COOK_TIME_READY))
              : 0;

          return (
            <button
              key={slot.id}
              className={`grill-slot grill-slot--${slot.state}`}
              onClick={() => tapGrillSlot(slot.id)}
            >
              <span className="grill-slot__emoji">{PATTY_EMOJI[slot.state]}</span>
              <span className="grill-slot__label">{PATTY_LABEL[slot.state]}</span>
              {(slot.state === 'cooking' || slot.state === 'ready') && (
                <div className={`cook-bar ${slot.state === 'ready' ? 'cook-bar--danger' : ''}`}>
                  <div
                    className="cook-bar__fill"
                    style={{ width: `${cookProgress * 100}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
