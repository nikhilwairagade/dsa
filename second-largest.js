function secondLargest(arr) {
    let largest = arr[0];
    let secondLargest = -1;

    for(let i = 1; i < arr.length; i++){
        if(arr[i] > largest){
            secondLargest = largest;
            largest = arr[i];
        }else if(arr[i] < largest &&  arr[i] > secondLargest){
            secondLargest = arr[i]
        }
    }
    return secondLargest;
}


console.log(secondLargest([8, 2, 3, 4, 5, 6, 7,9, 9]))