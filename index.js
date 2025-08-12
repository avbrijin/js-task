// Input                    2               3                           4
// output                  248             3927                        41664

let num = 2;
str = "";
let i = 1;
let sum = 1;
while (i <= 3) {
  sum = sum * num;
str=`${str}${sum}`
  i++;
}

console.log(str)