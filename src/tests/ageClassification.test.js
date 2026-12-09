const ageClassification = require('src/utils/ageClassification');
describe('Функція ageClassification(num)', () => {

    test('повертає null для від’ємних чисел', () => {
        expect(ageClassification(-1)).toBeNull();
        expect(ageClassification(-0.01)).toBeNull();
        expect(ageClassification(-100)).toBeNull();
    });

    test('повертає "Дитинство" для віку від 0 до 24 включно', () => {
        expect(ageClassification(0)).toBe('Дитинство');
        expect(ageClassification(12)).toBe('Дитинство');
        expect(ageClassification(24)).toBe('Дитинство');
    });

    test('повертає "Молодість" для віку від > 24 до 44 включно', () => {
        expect(ageClassification(24.01)).toBe('Молодість');
        expect(ageClassification(25)).toBe('Молодість');
        expect(ageClassification(35)).toBe('Молодість');
        expect(ageClassification(44)).toBe('Молодість');
    });
    test('повертає "Зрілість" для віку від > 44 до 65 включно', () => {
        expect(ageClassification(44.01)).toBe('Зрілість');
        expect(ageClassification(45)).toBe('Зрілість');
        expect(ageClassification(55)).toBe('Зрілість');
        expect(ageClassification(65)).toBe('Зрілість');
    });

    test('повертає "Старість" для віку від > 65 до 75 включно', () => {
        expect(ageClassification(65.01)).toBe('Старість');
        expect(ageClassification(66)).toBe('Старість');
        expect(ageClassification(70)).toBe('Старість');
        expect(ageClassification(75)).toBe('Старість');
    });

    test('повертає "Довголіття" для віку від > 75 до 90 включно', () => {
        expect(ageClassification(75.01)).toBe('Довголіття');
        expect(ageClassification(76)).toBe('Довголіття');
        expect(ageClassification(83)).toBe('Довголіття');
        expect(ageClassification(90)).toBe('Довголіття');
    });
    test('повертає "Рекорд" для віку від > 90 до 122 включно', () => {
        expect(ageClassification(90.01)).toBe('Рекорд');
        expect(ageClassification(91)).toBe('Рекорд');
        expect(ageClassification(110)).toBe('Рекорд');
        expect(ageClassification(122)).toBe('Рекорд');
    });

    test('повертає null для віку понад 122', () => {
        expect(ageClassification(122.01)).toBeNull();
        expect(ageClassification(123)).toBeNull();
        expect(ageClassification(150)).toBeNull();
    });
});