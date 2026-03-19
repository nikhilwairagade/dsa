function quickSort(arr, low, high) {
  if (low < high) {
    let pIndex = partition(arr, low, high);
    quickSort(arr, low, pIndex - 1);
    quickSort(arr, pIndex + 1, high);
  }
}

function partition(arr, low, high) {
  let i = low;
  let j = high;
  let pivot = arr[low];

  while (i < j) {
    while (arr[i] <= pivot && i <= high - 1) {
      i++;
    }

    while (arr[j] >= pivot && j >= low + 1) {
      j--;
    }

    if (i < j) {
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
  }

  let temp = arr[j];
  arr[j] = arr[low];
  arr[low] = temp;
  return j;
}


let a = [7,3,1,5,6,2,4,99,7,4,3]

quickSort(a, 0, a.length - 1);

console.log(a);
