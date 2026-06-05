import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { NutrientGrid } from '@/components/FoodSearch/NutrientGrid';
import type { FoodVariant } from '@/types/food';
import type { UserCustomNutrient } from '@/types/customNutrient';

const createFoodVariant = (
  overrides: Partial<FoodVariant> = {}
): FoodVariant => ({
  serving_size: 100,
  serving_unit: 'g',
  calories: 85,
  protein: 16.7,
  carbs: 0.6,
  fat: 1.5,
  dietary_fiber: 1,
  custom_nutrients: {
    'Vitamin B12 (Cobalamin/Cyanocobalamin)': 0,
  },
  ...overrides,
});

const customNutrient = (name: string, unit = 'mg'): UserCustomNutrient => ({
  id: name,
  user_id: 'user-1',
  name,
  unit,
  created_at: '2026-01-01T00:00:00.000Z',
  updated_at: '2026-01-01T00:00:00.000Z',
});

describe('Food search NutrientGrid', () => {
  it('uses wrapping auto-fit cells for dense nutrient lists', () => {
    const { container } = render(
      <NutrientGrid
        food={createFoodVariant()}
        visibleNutrients={[
          'calories',
          'protein',
          'carbs',
          'fat',
          'dietary_fiber',
          'Vitamin B12 (Cobalamin/Cyanocobalamin)',
        ]}
        energyUnit="kJ"
        convertEnergy={(value) => value}
        getEnergyUnitString={(unit) => unit}
        customNutrients={[
          customNutrient('Vitamin B12 (Cobalamin/Cyanocobalamin)'),
        ]}
      />
    );

    const grid = container.firstElementChild as HTMLElement;

    expect(grid).toHaveClass('grid', 'gap-x-4', 'gap-y-1');
    expect(grid).toHaveStyle({
      gridTemplateColumns: 'repeat(auto-fit, minmax(9rem, 1fr))',
    });
    expect(
      screen.getByText(/Vitamin B12 \(Cobalamin\/Cyanocobalamin\)/)
    ).toHaveClass('min-w-0', 'break-words');
  });
});
