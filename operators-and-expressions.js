"use strict";

/*

* ============================================================================
* OPERATORS AND EXPRESSIONS IN JAVASCRIPT
* ============================================================================
* Paste this entire file directly into any `.js` file and run it in Node.js
* or a modern browser console. Every line is valid, runnable JavaScript.
* Core Definitions:
* * Expression: Any valid unit of code that evaluates to a value (e.g. 2 + 3).


* * Operator:   A symbol or keyword that acts on one or more operands.


* * Unary:    1 operand  (e.g. !flag, -x, typeof x)


* * Binary:   2 operands (e.g. a + b, a === b)


* * Ternary:  3 operands (e.g. condition ? a : b)
*/



// ============================================================================
// 1. ARITHMETIC OPERATORS
// ============================================================================
{
let x = 10;
const y = 3;

console.log("--- 1. Arithmetic ---");
console.log("Addition (10 + 3):", x + y);               // 13
console.log("Subtraction (10 - 3):", x - y);            // 7
console.log("Multiplication (10 * 3):", x * y);         // 30
console.log("Division (10 / 3):", x / y);               // 3.3333333333333335
console.log("Remainder / Modulo (10 % 3):", x % y);     // 1
console.log("Exponentiation (10  3):", x ^ y);       // 1000

// Unary plus (converts to number) and unary negation
console.log("Unary plus (+'42'):", +"42");              // 42
console.log("Unary plus (+true):", +true);              // 1
console.log("Unary negation (-y):", -y);                // -3

// Increment (++) and Decrement (--)
console.log("Postfix x++:", x++);                       // 10 (then x becomes 11)
console.log("After x++:", x);                           // 11
console.log("Prefix ++x:", ++x);                        // 12 (increments first)
console.log("Postfix x--:", x--);                       // 12 (then x becomes 11)
console.log("Prefix --x:", --x);                        // 10

// BigInt arithmetic (do not mix directly with standard numbers)
const bigA = 1_000_000_000_000n;
const bigB = 2n;
console.log("BigInt multiplication:", bigA * bigB);     // 2000000000000n
}

// ============================================================================
// 2. ASSIGNMENT OPERATORS
// ============================================================================
{
console.log("\n--- 2. Assignment ---");

let a = 10;  // Basic assignment
a += 5;      // 15 (a = a + 5)
a -= 3;      // 12 (a = a - 3)
a *= 2;      // 24 (a = a * 2)
a /= 4;      // 6  (a = a / 4)
a %= 4;      // 2  (a = a % 4)
a = 3;     // 8  (a = a  3)
console.log("Compound arithmetic:", a);                 // 8

// Bitwise compound assignments
let b = 5;   // 0101
b &= 3;      // 0001 (1)
b |= 4;      // 0101 (5)
b ^= 1;      // 0100 (4)
b <<= 1;     // 1000 (8)
b >>= 1;     // 0100 (4)
b >>>= 1;    // 0010 (2)
console.log("Compound bitwise:", b);                    // 2

// Logical assignments (ES2021)
let c = null;
c ??= "default";   // Assigns only if c is null or undefined
let d = 0;
d ||= 42;          // Assigns only if d is falsy
let e = "active";
e &&= "updated";   // Assigns only if e is truthy
console.log("Logical assignments:", c, d, e);           // "default" 42 "updated"

// Destructuring assignment
const [first, , third = 99] = [10, 20];
const { name: userName, role = "guest" } = { name: "Ali" };
console.log("Destructuring:", first, third, userName, role); // 10 99 "Ali" "guest"
}

// ============================================================================
// 3. COMPARISON (RELATIONAL) OPERATORS
// ============================================================================
{
console.log("\n--- 3. Comparison ---");
console.log("Loose equality (5 == '5'):", 5 == "5");         // true (coerces types)
console.log("Strict equality (5 === '5'):", 5 === "5");      // false (preferred)
console.log("Loose inequality (5 != '5'):", 5 != "5");       // false
console.log("Strict inequality (5 !== '5'):", 5 !== "5");    // true

console.log("Greater than (10 > 5):", 10 > 5);               // true
console.log("Less than (10 < 5):", 10 < 5);                  // false
console.log("Greater or equal (5 >= 5):", 5 >= 5);           // true
console.log("Less or equal (4 <= 5):", 4 <= 5);              // true

// Strings compare lexicographically by UTF-16 code unit
console.log("'apple' < 'banana':", "apple" < "banana");      // true

// NaN edge case
console.log("NaN === NaN:", NaN === NaN);                    // false
console.log("Object.is(NaN, NaN):", Object.is(NaN, NaN));    // true
}

// ============================================================================
// 4. LOGICAL, NULLISH COALESCING & OPTIONAL CHAINING
// ============================================================================
{
console.log("\n--- 4. Logical / Nullish / Optional ---");

// && and || short-circuit and return one of their operand values
console.log("AND (true && 'ok'):", true && "ok");            // "ok"
console.log("AND (false && 'ok'):", false && "ok");          // false
console.log("OR (0 || 'fallback'):", 0 || "fallback");       // "fallback" (0 is falsy)
console.log("NOT (!true):", !true);                          // false
console.log("Double NOT (!!'hello'):", !!"hello");           // true (boolean coercion)

// Nullish coalescing (??): only falls back for null or undefined (keeps 0, "", false)
const count = 0;
console.log("Nullish (0 ?? 10):", count ?? 10);              // 0
console.log("Nullish (null ?? 10):", null ?? 10);            // 10
console.log("Nullish (undefined ?? 10):", undefined ?? 10);  // 10
// Note: mixing ?? with && or || requires explicit parentheses
console.log("Grouped ?? with ||:", (false || null) ?? "safe"); // "safe"

// Optional chaining (?.): short-circuits to undefined instead of throwing
const user = { profile: { city: "Lahore" }, items: ["book"] };
console.log("Optional prop:", user?.profile?.city);          // "Lahore"
console.log("Missing prop:", user?.settings?.theme);         // undefined
console.log("Optional index:", user?.items?.[0]);            // "book"
console.log("Optional call:", user?.missingMethod?.());      // undefined
}

// ============================================================================
// 5. CONDITIONAL (TERNARY) & STRING OPERATORS
// ============================================================================
{
console.log("\n--- 5. Ternary & Strings ---");

const score = 84;
const status = score >= 50 ? "Pass" : "Fail";
console.log("Ternary:", status);                             // "Pass"

// String concatenation (+ and +=)
let message = "Hello, " + "world";
message += "!";

// Template literal expression (supports interpolation of any expression)
const report = `${message} Score: ${score} (Grade: ${score >= 80 ? "A" : "B"})`;
console.log("Template literal:", report); // "Hello, world! Score: 84 (Grade: A)"
}

// ============================================================================
// 6. BITWISE OPERATORS (32-bit signed integers)
// ============================================================================
{
console.log("\n--- 6. Bitwise ---");
const p = 5; // 0101
const q = 3; // 0011

console.log("AND (5 & 3):", p & q);                          // 1  (0001)
console.log("OR (5 | 3):", p | q);                           // 7  (0111)
console.log("XOR (5 ^ 3):", p ^ q);                          // 6  (0110)
console.log("NOT (~5):", ~p);                                // -6 (-(p + 1))
console.log("Left shift (5 << 1):", p << 1);                 // 10 (1010)
console.log("Signed right shift (5 >> 1):", p >> 1);         // 2  (0010)
console.log("Zero-fill right shift (-1 >>> 24):", -1 >>> 24);// 255
}

// ============================================================================
// 7. UNARY, TYPE, MEMBERSHIP & SPECIAL OPERATORS
// ============================================================================
{
console.log("\n--- 7. Unary / Type / Special ---");
const obj = { id: 1, temp: "remove me" };
const arr = [10, 20, 30];

// typeof: returns type name as a string
console.log("typeof 42:", typeof 42);                        // "number"
console.log("typeof 'hi':", typeof "hi");                    // "string"
console.log("typeof null:", typeof null);                    // "object" (legacy quirk)
console.log("typeof undeclared:", typeof undeclaredName);    // "undefined" (no throw)

// instanceof: checks prototype chain
console.log("arr instanceof Array:", arr instanceof Array);  // true
console.log("arr instanceof Object:", arr instanceof Object);// true

// in: checks own or inherited property key / array index
console.log("'id' in obj:", "id" in obj);                    // true
console.log("1 in arr:", 1 in arr);                          // true
console.log("'toString' in obj:", "toString" in obj);        // true

// delete: removes an own configurable property from an object
const removed = delete obj.temp;
console.log("delete obj.temp:", removed, "'temp' in obj:", "temp" in obj); // true false

// void: evaluates an expression and returns undefined
console.log("void (1 + 2):", void (1 + 2));                  // undefined

// Comma operator: evaluates each expression left-to-right, returns the last
let n = 0;
const commaVal = ((n += 1), (n *= 5), n + 2);
console.log("Comma operator:", commaVal);                    // 7

// Grouping operator () overrides default precedence
console.log("2 + 3 * 4:", 2 + 3 * 4);                        // 14
console.log("(2 + 3) * 4:", (2 + 3) * 4);                    // 20

// Spread syntax (...) for iterables and object properties
const merged = [...arr, 40, 50];
const cloned = { ...obj, active: true };
console.log("Spread array:", merged);                        // [10, 20, 30, 40, 50]
console.log("Spread object:", cloned);                       // { id: 1, active: true }
}

// ============================================================================
// 8. EXPRESSIONS (LITERALS, FUNCTIONS, CLASSES, `new`, `this`, `super`, `yield`, `await`)
// ============================================================================
{
console.log("\n--- 8. Expression Forms ---");

// Primary expressions (literals)
const dec = 42;
const hex = 0xff;       // 255
const bin = 0b1010;     // 10
const oct = 0o17;       // 15
const regex = /js/i;
console.log("Literals:", dec, hex, bin, oct, regex.test("JS")); // 42 255 10 15 true

// Property access (dot and bracket notation)
const key = "status";
const record = { status: "ready", "multi-word": true };
console.log("Property access:", record[key], record["multi-word"]); // "ready" true

// Function expression, arrow function expression, and IIFE
const add = function (a, b) {
return a + b;
};
const square = (n) => n * n;
const iife = (() => "ran immediately")();
console.log("Functions:", add(2, 3), square(4), iife); // 5 16 "ran immediately"

// Class expression, `new`, `new.target`, `this`, and `super`
const Animal = class {
constructor(name) {
this.name = name;
this.createdAs = new.target.name;
}
speak() {
return `${this.name} makes a sound.`;
}
};

class Dog extends Animal {
speak() {
return `${super.speak()} ${this.name} barks!`;
}
}

const pet = new Dog("Rex");
console.log("Class / new / super:", pet.speak(), `[${pet.createdAs}]`); // "Rex makes a sound. Rex barks! [Dog]"

// Generator expression (`function*` and `yield`)
const makeCounter = function* () {
yield 1;
yield 2;
yield 3;
};
const gen = makeCounter();
console.log("Generator yield:", gen.next().value, gen.next().value, gen.next().value); // 1 2 3

// Async function expression & `await` (wrapped inside async to work in all .js scripts)
const runAsync = async () => {
const data = await Promise.resolve("async value ready");
console.log("Async / await:", data); // "async value ready"
};
runAsync();
}

/*

* ============================================================================
* 9. OPERATOR PRECEDENCE QUICK REFERENCE (HIGHEST TO LOWEST)


* ============================================================================
* 18: Grouping              ( ... )
* 17: Member / Call         obj.prop, obj?.prop, obj[k], fn(), new Fn()
* 16: New (no args)         new Fn
* 15: Postfix               x++, x--
* 14: Unary / Prefix        ! ~ +x -x ++x --x typeof void delete await
* 13: Exponentiation                            (right-to-left)
* 12: Multiplicative        * / %
* 11: Additive              + -
* 10: Bitwise shift         << >> >>>
* 9: Relational            < <= > >= in instanceof
* 8: Equality              == != === !==
* 7: Bitwise AND           &
* 6: Bitwise XOR           ^
* 5: Bitwise OR            |
* 4: Logical AND           &&
* 3: Logical OR / Nullish  || ??
* 2: Assignment / Misc     = += ... ?: => yield ...spread  (mostly right-to-left)
* 1: Comma                 ,
*/