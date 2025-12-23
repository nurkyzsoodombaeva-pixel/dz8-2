var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

function numMax(num) {
    var max = num[0]
    for (var i = 0; i < num.length; i = i + 1) {
        if (num[i] > max) {
            max = num[i]
        }
    }
    return max
}

console.log(numMax(numbers))
console.log(numMax([-10, -5, -3, -1, -4, -9, -2]))
console.log(numMax([55, 885, 52, 94, 84, 74, 0]))
console.log(numMax([7, 4, 46, 22, 74, 96, 71, -45]))