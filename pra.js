

function se(a) {
    let n = a.length;
    for(let i = 0; i < n; i++) {
        let l = i;
        console.log("--", l);
        for(let j= i; j < n; j ++) {
            if(a[l] > a[j]) {
               l = j; 
            }
        }
        let temp = a[i];
        a[i] = a[l];
        a[l] = temp;
    }
    return a
}

function ins(a) {
    const n = a.length;
    for(let i = 0; i < n; i++) {
        let j = i;
        while(j > 0 && a[j-1] > a[j]) {
            let temp = a[j - 1];
            a[j - 1] = a[j]
            a[j] = temp
            j--;
        }
    }
    return a;
}

function bub(a){
    for(let i = a.length - 1; i >=1; i--){
        let sorted = true
        for(let j = 0; j <= i; j++){
            if(a[j] > a[j + 1]){
                const temp = a[j]
                a[j] = a[j+1]
                a[j+1] = temp
            }
        }
    }
    return a;
}


function merge(a, low, high){
    if(low >= high) return;

    let mid = Math.floor((low+high)/2);

    merge(a, low, mid);
    merge(a, mid+1, high);

    mergeSort(a, low, mid, high);
}



function mergeSort(a, low, mid, high){
    let left = low;
    let right = mid + 1;

    let temp = []
    while(left <= mid && right <= high){
        if(a[left] <= a[right]){
            temp.push(a[left]);
            left++;
        }else {
            temp.push(a[right]);
            right++;
        }
    }

    while(left <= mid){
        temp.push(a[left])
        left++;
    }

    while(right <= high){
        temp.push(a[right]);
        right++;
    }

    for(let i = low; i <= high; i++){
        a[i] = temp[i - low]
    }

}
let as = [3,2,4,2,4,6]
merge(as, 0, 5);

console.log("====", as)
