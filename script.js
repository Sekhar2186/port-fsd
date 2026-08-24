console.error('error');
console.warn('alert');

console.table({ name: 'Sekhar', email: 'somasekharkurapati6423@gmail.com' });

console.group('simple')
console.error('error');
console.warn('alert');
console.table({ name: 'Sekhar', email: 'somasekharkurapati6423@gmail.com' });
console.groupEnd();

const styles = 'padding : 10px ; background-color : white ; color : green';

console.log('%cHello World', styles);

let firstName = 'soma';
let lastName = 'sekhar';

console.log(firstName, lastName);

let x;
const name = 'sekhar';
const age = 20;

x = 'Hello , My name is ' + name + ' and I am ' + age + 'years old' ;

x = `Hello , my name is ${name} and i am ${age} years old`; 
console.log(x);

let d;
 d = new Date();
 d = d.toString();

 d = new Date('2025-05-21 : 2:30:0');
 console.log(d);

 