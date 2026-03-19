/**
 * arr
 * return sorted arr
 * @complaxity N log base 2(n) average worst best
 * @spaceComplexity O(n) 
 */
function mergeSort(arr, low, high, pos) {
  // console.log("====pos", pos);
  // console.log("====loww", low, "highh", high);
  if (low == high) return;
  let mid = Math.floor((low + high) / 2);
  // console.log("====mid", mid);
  mergeSort(arr, low, mid, "F");

  mergeSort(arr, mid + 1, high, 'S');

  merge(arr, low, mid, high);
}

function merge(arr, low, mid, high) {
  let left = low;
  let right = mid + 1;
  let temp = [];
  while (left <= mid && right <= high) {
    if (arr[left] <= arr[right]) {
      temp.push(arr[left]);
      left++;
    } else {
      temp.push(arr[right]);
      right++;
    }
  }

  while (left <= mid) {
    temp.push(arr[left]);
    left++;
  }

  while (right <= high) {
    temp.push(arr[right]);
    right++;
  }
 console.log('start--------------------------------')
  console.log("--", low, high, temp, arr)

  for (let i = low; i <= high; i++) {
    console.log("====i", i, "low", low, "i - low", i - low);
    arr[i] = temp[i - low];
  }
  console.log('--------------------------------')
  console.log("-->>", arr)
}

let arr = [ 43,-1, 32, 2, -11, 3, 4, 3, 2,];
mergeSort(arr, 0, arr.length - 1, 'start');
console.log(arr);
