import { appendMissingCustomNutrients } from '@/utils/foodForm';

describe('appendMissingCustomNutrients', () => {
  it('preserves visible nutrient order and appends active custom nutrients', () => {
    expect(
      appendMissingCustomNutrients(
        ['calories', 'protein', 'Omega 3'],
        [{ name: 'Omega 3' }, { name: 'Caffeine' }, { name: 'Creatine' }]
      )
    ).toEqual(['calories', 'protein', 'Omega 3', 'Caffeine', 'Creatine']);
  });

  it('ignores blank custom nutrient names', () => {
    expect(
      appendMissingCustomNutrients(
        ['calories'],
        [{ name: '' }, { name: '  ' }, { name: null }, { name: 'Fiber Plus' }]
      )
    ).toEqual(['calories', 'Fiber Plus']);
  });
});
