// Comapire the adjacent elements and swap them if they are in wrong order

/**
 * arr
 * return sorted arr
 * @complaxity O(n^2) average worst
 * best case O(n) if array is already sorted
 * @spaceComplexity O(1)
 */
function bubbleSort(arr) {
  for (let i = arr.length - 1; i >= 1; i--) {
    let sorted = true;
    for (let j = 0; j <= i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j + 1];
        arr[j + 1] = arr[j];
        arr[j] = temp;
        sorted = false;
      }
    }
    if (sorted) {
      break;
    }
    console.log("loop")
  }
  return arr;
}

let sortedArray = bubbleSort([3,4,3,2,43,32,2]);

console.log(sortedArray);
