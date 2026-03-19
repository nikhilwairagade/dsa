// var maxDiff = function(num) {
//     let numsB = String(num).split('');
//     let isSmallFound = false;
//     let small;
//     for(let i = 0; i < numsB.length; i ++){ 
//         if(numsB[i] < '9' && !isSmallFound){
//             small = numsB[i];
//             numsB[i] = '9';
//             isSmallFound = true;
//         }else if(isSmallFound && numsB[i] == small){
//             numsB[i] = '9';
//         }
//     }

//     let numsS = String(num).split('');
//     let isBigFound = false;
//     let big;
//     let replaceNumber = '0'

//     if(numsS[0] != '1'){
//         big = numsS[0];
//         numsS[0] = '1';
//         isBigFound = true;
//         replaceNumber = '1';
//     }

//     for(let i = 1; i < numsS.length; i ++){
//         if(numsS[i] > '1' && !isBigFound){
//             big = numsS[i];
//             numsS[i] = replaceNumber;
//             isBigFound = true;
//         }else if(isSmallFound && numsS[i] == big){
//             numsS[i] = replaceNumber;
//         }
//     }


//     console.log("===", Number(numsB.join(''))- Number(numsS.join('')));
// };


// maxDiff(9288)



// var getIntersectionNode = function(headA, headB) {
//     let asn = null;
//     let a = headA.length;
//     let b = headB.length;
//     let min = Math.min(a, b);

//     for(let i = 0; i < min; i++){
//         if(headB.includes(headA[i])){
//             return `Intersected at '${headA[i]}'`
//         }
//     }
// };


// console.log(getIntersectionNode([4,1,8,4,5], [5,0,1,8,4,5]))



// Lower bound

// find the number less than or equal to target


function lowerBound(arr, target) {
    let left = 0;
    let right = arr.length;
    let ans = arr.length;

    while(left <= right){
        let mid = Math.floor((left + right) / 2);

        if(arr[mid] <= target){
            ans = mid;
            left = mid + 1
        }else{
            right = mid - 1;
        }
    }
    return ans;
}


function lowerBound2(arr, target) {
    let left = 0;
    let right = arr.length;
    let ans = arr.length;

    while(left <= right){
        let mid = Math.floor((left + right) / 2);

        if(arr[mid] >= target){
            ans = mid;
            right = mid - 1
        }else{
            left = mid + 1;
        }
    }
    return ans;
}


console.log(lowerBound([1,2,4,4,5,9,43], 8));
console.log(lowerBound2([1,2,4,4,5,9,43], 8));