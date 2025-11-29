const calculator = require('./calculator');

test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});

test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});

// tarea 1

// tarea 1 división  y multiplicación 
test("8/2 = 4", ()=>{
    expect(calculator.divide(8, 2)).toBe(4);
    });

test("0/0 = no se puede dividir a cero",()=>{
    expect(calculator.divide(0, 0)).toBe(`no se puede dividir a cero`);
     }); 
test("-6/-3 = 2",()=>{
    expect(calculator.divide(-6 , -3)).toBe(2); 
    });


test("9 * 9 = 81", ()=>{
    expect(calculator.multiply(9, 9)).toBe(81);
    });
    // tarea 3
test("5 * 0 = 0", ()=>{
    expect(calculator.multiply(5, 0)).toBe(0);
    });
test("-3 * 2 = -6", ()=>{
    expect(calculator.multiply(-3, 2)).toBe(-6);
    });