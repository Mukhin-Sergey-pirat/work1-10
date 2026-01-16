//1
console.log("task1")
const arr = [3, 5, 7, 5, 7, 9];

const x = arr
  .filter((item, index) => arr.indexOf(item) === index)
  .sort((a, b) => b - a);

const secLarg = x[1];

console.log(secLarg);

//2
console.log("task2")
const arr2 = [1, 2, 2, 4];
const duble = arr2.some((el, i) => i < arr2.length - 1 && el === arr2[i + 1]);
console.log(duble);


//3
console.log("task3")
function sunInd(arr) {
    let sum = 0;
    for (let i = 1; i < arr.length; i += 2) {
        sum += arr[i];
    }
    return sum;
}
console.log(sunInd([1, 2, 3, 4, 5]));

//4
console.log("task4")
function Pal(arr3, start = 0, end = arr3.length - 1) {
    if (start >= end) return true;
    if (arr3[start] !== arr3[end]) return false;
    return Pal(arr3, start + 1, end - 1);
}
console.log(Pal([1, 2, 3, 2, 1]));
console.log(Pal([1, 2, 3, 4])); 

//5
console.log("task5")
function getFirst(arr5) {
    return arr5.filter((item, index) => arr5.indexOf(item) === index);
}
console.log(getFirst([1, 2, 2, 3, 4, 4]));

//6
console.log("task6")
function splitMas(arr6) {
    const positives = arr6.filter(num => num > 0);
    const nonPositives = arr6.filter(num => num <= 0);
    return [positives, nonPositives];
}
console.log(splitMas([-1, -4, 7, -2, 8, 10]));

//7
console.log("task7")
function addArray(arr7, arr8) {
    return [...arr7, ...arr8].sort((a, b) => a - b);
}
console.log(addArray([1, 3, 5], [2, 4, 6]));

//8
console.log("task8")
function five(arr9) {
    return arr9.some(element => element % 5 === 0);
}
console.log(five([1, 2, 3, 15]));

//10
console.log("task10")
function leveling(arr10) {
    if (arr10.length <= 1) {
        return true;
    }
    for (let i = 1; i < arr10.length; i++) {
        if (arr10[i] <= arr10[i - 1]) {
            return false;
        }
    }
    return true;
}
console.log(leveling([1, 2, 3, 4]));