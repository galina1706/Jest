const weekFn = require('../weekFn');

describe('Функція weekFn(cond)', () => {

    test('повертає null для неіснуючих днів тижня та некоректних типів', () => {
        expect(weekFn(0)).toBeNull();
        expect(weekFn(-1)).toBeNull();
        expect(weekFn(8)).toBeNull();
        expect(weekFn(9)).toBeNull();
        expect(weekFn(1.5)).toBeNull();
        expect(weekFn('2')).toBeNull();
        expect(weekFn(null)).toBeNull();
        expect(weekFn()).toBeNull();
    });

    test('повертає коректну назву дня тижня для чисел від 1 до 7', () => {
        expect(weekFn(1)).toBe('Понеділок');
        expect(weekFn(2)).toBe('Вівторок');
        expect(weekFn(3)).toBe('Середа');
        expect(weekFn(4)).toBe('Четвер');
        expect(weekFn(5)).toBe("П\'ятниця");
        expect(weekFn(6)).toBe('Субота');
        expect(weekFn(7)).toBe('Неділя');
    });
});