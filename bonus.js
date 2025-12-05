//  kth-missing-positive-number
// Given an array arr of positive integers sorted in a strictly increasing order, and an integer k.
// Return the kth positive integer that is missing from this array.
// Example 1:
// Input: arr = [2,3,4,7,11], k = 5
// Output: 9
// Explanation: The missing positive integers are [1,5,6,8,9,10,12,13,...]. The 5th missing positive integer is 9.

function missingPositiveNumber(array, k) {
    let missing = 0 //3add missing numbers 
    let current = 1 //hena hashouf hal currrent da mawgod fl array wala la
    let i = 0 // da index 3ady 
    while (true) {
        if (i < array.length && array[i] === current) {
            i++;
        } else {
            missing++;
            if (missing == k) {
                return current

            }
        }
        current++
    }
}
console.log(missingPositiveNumber([2, 3, 4, 7, 11], 5));

/*
el steps habd2  mn rakm 1 a check hal mawgod la fa kda missing =#1

 2 hal mawgod ah ha3ml i++ w akml w hakza 
 2,3,4 mawgoden 
 hagy 3and 5 msh mawgoda missing #2 
 6 msh mawgoda missing #3
 7 mawgoda 
 8 la fa missing #4
 9 la fa missing baa b #5 => w de el k bta3tna  han stop hna 
*/