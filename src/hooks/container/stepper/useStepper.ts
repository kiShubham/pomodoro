import { triggerHaptic } from '@/services/haptics/haptics';

type UseStepperOptions = {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
};

export function useStepper({ value, min, max, step = 1, onChange }: UseStepperOptions) {
  const change = (next: number) => {
    const clamped = Math.min(Math.max(next, min), max);
    if (clamped === value) return;
    triggerHaptic('selection');
    onChange(clamped);
  };

  return {
    canDecrement: value > min,
    canIncrement: value < max,
    decrement: () => change(value - step),
    increment: () => change(value + step),
  };
}
