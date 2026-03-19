
let a = [7,3,32,26,62,65,6,88.66];

// selection sort
// for(let i = 0; i < a.length -1; i++){
//     let min = i;
//     for(let j = i; j < a.length; j++) {
//         if(a[j] < a[min]){
//             min = j
//         }
//     }
//     let temp = a[min];
//     a[min] = a[i];
//     a[i] = temp;
// }

// console.log(a);


// bubble sort

// for(let i = a.length -1; i >= 0; i--){
//     for(let j = 0; j < i; j++){
//         if(a[j] > a[j + 1]){
//             let temp = a[j];
//             a[j] = a[j + 1];
//             a[j+1] = temp
//         }
//     }
// }

// console.log(a);

// // insertion sort
// for(let i = 0; i <= a.length; i++){
//     let j = i;
//     while(j > 0 && a[j -1] > a[j]){
//         let temp = a[j-1];
//         a[j-1] = a[j];
//         a[j] = temp;
//         j--;
//     }
// }

// console.log(a);

function merge(a, low, mid, high){
    let left = low;
    let right = mid + 1;
    let temp = [];

    while(left <= mid && right <= high){
        if(a[left] <= a[right]){
            temp.push(a[left]);
            left++;
        }else{
            temp.push(a[right]);
            right++;
        }
    }

    while(left <= mid){
        temp.push(a[left]);
        left++;
    }

    while(right <= high){
        temp.push(a[right]);
        right++;
    }

    for(let i = low; i <= high; i++){
        a[i] = temp[i - low];
    }
}

function mergeSort(a, low, high){
    if(low == high) return;
    let mid = Math.floor((low + high) / 2);

    mergeSort(a, low, mid);
    mergeSort(a, mid + 1, high)
    merge(a, low, mid, high);
}

mergeSort(a, 0, a.length -1);
console.log(a);