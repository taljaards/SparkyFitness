import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { NutrientGrid } from '@/components/FoodSearch/NutrientFormGrid';
import {
  createDefaultFormVariant,
  type FormFoodVariant,
} from '@/utils/foodForm';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (_key: string, options?: { defaultValue?: string }) =>
      options?.defaultValue ?? _key,
  }),
}));

const KCAL_TO_KJ = 4.184;

const convertEnergy = (
  value: number,
  from: 'kcal' | 'kJ',
  to: 'kcal' | 'kJ'
) => {
  if (from === to) return value;
  return from === 'kcal' ? value * KCAL_TO_KJ : value / KCAL_TO_KJ;
};

function TestNutrientGrid() {
  const [variant, setVariant] = useState<FormFoodVariant>(() =>
    createDefaultFormVariant()
  );

  return (
    <>
      <NutrientGrid
        variantIndex={0}
        variant={variant}
        visibleNutrients={['calories']}
        energyUnit="kJ"
        convertEnergy={convertEnergy}
        customNutrients={[]}
        onUpdate={(_, field, value) => {
          if (field !== 'calories') return;
          setVariant((prev) => ({
            ...prev,
            calories: value as number | undefined,
          }));
        }}
      />
      <output data-testid="stored-calories">{variant.calories ?? ''}</output>
    </>
  );
}

describe('NutrientGrid', () => {
  it('keeps kJ keyboard entry visible while storing calories internally as kcal', () => {
    render(<TestNutrientGrid />);

    const input = screen.getByLabelText('Calories (kJ)');

    fireEvent.change(input, { target: { value: '1' } });

    expect(input).toHaveValue(1);
    expect(
      Number(screen.getByTestId('stored-calories').textContent)
    ).toBeCloseTo(1 / KCAL_TO_KJ);
  });

  it('increments and decrements the visible kJ value by one without compounding conversion', () => {
    render(<TestNutrientGrid />);

    const input = screen.getByLabelText('Calories (kJ)');
    const increment = screen.getByRole('button', { name: 'Increment value' });
    const decrement = screen.getByRole('button', { name: 'Decrement value' });

    fireEvent.change(input, { target: { value: '1' } });
    fireEvent.click(increment);

    expect(input).toHaveValue(2);
    expect(
      Number(screen.getByTestId('stored-calories').textContent)
    ).toBeCloseTo(2 / KCAL_TO_KJ);

    fireEvent.click(decrement);

    expect(input).toHaveValue(1);
    expect(
      Number(screen.getByTestId('stored-calories').textContent)
    ).toBeCloseTo(1 / KCAL_TO_KJ);
  });
});
