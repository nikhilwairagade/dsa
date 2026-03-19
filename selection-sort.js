// Select minimum replace from current index

/**
 *
 * @param {gives array} arr
 * @returns {sorted array}
 * @complaxity O(n^2) best average worst
 * @spaceComplexity O(1)
 */
function selectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let min = i;
    console.log(i, arr[i])
    for (let j = i; j < arr.length; j++) {
     
      if (arr[j] < arr[min]) {
        min = j;
      }
    }
    let temp = arr[min];
    arr[min] = arr[i];
    arr[i] = temp;
  }
  return arr;
}

const result = selectionSort(['ds', 'd',  'a', 'c', 'b']);

console.log(result);
