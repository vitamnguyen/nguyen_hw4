function analyzeArray(arr) {
    return {
        firstElement: arr[0],
        lastElement: arr[arr.length - 1],
        length: arr.length
    };
}


let result1 = analyzeArray([4, 8, 12, 5, 20]);
let result2 = analyzeArray(["a", 2, "Hello", 6, [4, 5], "bye", { name: "Alice", score: 98 }]);


console.log(result1);
console.log(result2);

document.body.innerHTML += `<pre>${JSON.stringify(result1, null, 2)}</pre>`;
document.body.innerHTML += `<pre>${JSON.stringify(result2, null, 2)}</pre>`;