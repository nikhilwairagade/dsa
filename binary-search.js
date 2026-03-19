function bs(arr, low, high, target){
    if(low > high) return -1;

    const mid = Math.floor((low + high) / 2);

    if(arr[mid] == target) return mid;
    else if ( target > arr[mid]) return bs(arr, mid + 1, high, target)
    else return bs(arr, low, mid -1, target)

 }
   
 
 console.log( bs([1,4,6,8,9,11,23], 0, 6, 1000))