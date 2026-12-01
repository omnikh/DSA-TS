function reverseBits(n: number): number {
    let res =0;
    for(let i = 0;i<32;i++){
    if(n % 2 !=0){
        res = res << 1;
        res += 1;
    }else{
        res =res << 1;
    } 
    n = n >>1;
    }
    return res;
};

console.log(reverseBits(24))