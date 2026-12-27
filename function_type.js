function greet(name,last){
    return `${name} ${last} salary is: `;
}
function salary(number){
    return number*12;
}
console.log(salary(50000));
console.log(`${greet('aryan','karki')} ${salary(50000)}`);
