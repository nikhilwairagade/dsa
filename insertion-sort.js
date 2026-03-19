// Place at proper position

// Insertion Sort
// Time Complexity: O(n^2) average worst
// best case O(n) if array is already sorted
// Space Complexity: O(1)
function InsertionSort(arr) {
  for (let i = 0; i <= arr.length; i++) {
    let j = i;
    while (j > 0 && arr[j - 1] > arr[j]) {
      let temp = arr[j - 1];
      arr[j - 1] = arr[j];
      arr[j] = temp;
      j--;
    }
  }
  return arr;
}


let sortedArray = InsertionSort([1, 3, 4, 6, 8, 2]);

console.log(sortedArray);