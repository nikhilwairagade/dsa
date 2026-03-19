function logestSubArrSum(arr, k){
    let maxLength = 0;
    let r = 0;
    let l = 0;
    let sum = arr[0];

    while(r < arr.length){

        while(sum > k && l <= r){
            sum -= arr[l];
            l++;
        }


        console.log("l:", l, "r:", r, "sum:", sum);

        if(sum == k){
            maxLength = Math.max(maxLength, r - l + 1);
        }

        r++;
        if( r < arr.length) sum += arr[r];
    }
    return maxLength;

}

console.log(logestSubArrSum([1,2,6,4,4], 7));