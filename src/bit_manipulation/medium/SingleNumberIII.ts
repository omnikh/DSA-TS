function singleNumber(nums: number[]): number[] {
    let firstXorRes = 0;
    let res : number[]= [];  

    for(let i =0; i< nums.length;i++){
        firstXorRes ^= nums[i]!;
    }
    console.log("first xor: "+firstXorRes)
    let exclusiveBitNo =1;
    for(let i =0;i< 32;i++){
       if((firstXorRes & 1) == 1){
           exclusiveBitNo <<= i;
           break;
       }else{
        firstXorRes >>= 1;
       }
    }
    let leftBoxXoredRes= 0;
    let rightBoxXoredRes=0;
    for(let i =0;i< nums.length;i++){
        if((exclusiveBitNo & nums[i]!) == exclusiveBitNo){
            leftBoxXoredRes ^= nums[i]!;
        }else{
            rightBoxXoredRes ^= nums[i]!;
        }
    }
    res[0] = leftBoxXoredRes, res[1] = rightBoxXoredRes;
    return res;
};

console.log(singleNumber([-1,0,0,2]))