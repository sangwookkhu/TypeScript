// number
let num1: number = 123;
let num2: number = -123;
let num3: number = 0.123;
let num4: number = -0.123;
let num5: number = Infinity;
let num6: number = -Infinity;
let num7: number = NaN;

// string
let str1: string = "hello";
let str2: string = 'hello';
let str3: string = `hello`;
let str4: string = `hello ${str1}`;

// boolean
let bool1 : boolean = true;
let bool2 : boolean = false;

// null
let null1: null = null;

// undefined
let unde1: undefined = undefined;

// null 값을 다른 타입의 변수에 할당
// let numA = null;

//let numA: number = null; 
// // TypeScript에서는 null을 다른 타입에 할당할 수 있지만, strictNullChecks가 활성화된 경우에는 허용되지 않음

// 리터럴 타입
let numA: 10 = 10;
let strA: "hello" = "hello";
let boolA: true = true;
let boolB: false = false;