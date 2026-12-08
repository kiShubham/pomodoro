import { View } from 'react-native';

import { IconButton } from '@/components/icon-button/icon-button';
import { Text } from '@/components/text/text';
import { useStepper } from '@/hooks/container/stepper/useStepper';

import { styles } from './stepper.styles';

type StepperProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
};

export function Stepper({ label, value, min, max, step, unit, onChange }: StepperProps) {
  const { canDecrement, canIncrement, decrement, increment } = useStepper({
    value,
    min,
    max,
    step,
    onChange,
  });
  const display = unit ? `${value} ${unit}` : String(value);

  return (
    <View style={styles.stepper}>
      <IconButton
        icon="remove"
        accessibilityLabel={`Decrease ${label}`}
        onPress={decrement}
        disabled={!canDecrement}
      />
      <Text variant="strong" style={styles.value} accessibilityLabel={`${label}, ${display}`}>
        {display}
      </Text>
      <IconButton
        icon="add"
        accessibilityLabel={`Increase ${label}`}
        onPress={increment}
        disabled={!canIncrement}
      />
    </View>
  );
}
