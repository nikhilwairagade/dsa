function lowerBound(arr, target) {
    let l = 0;
    let h = arr.length - 1;
    let ans = arr.length;

    while(l <= h){
        let mid = Math.floor((l + h) / 2);
        if(arr[mid] < target){
            l = mid + 1;
        }else{
            ans = mid;
            h = mid - 1;
        }
}
return ans;
}


console.log(lowerBound([1,2,4,4,5,9,43], 1));