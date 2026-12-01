function rangeBitwiseAnd(left: number, right: number): number {
    let res=0;
    let part = 0;
    let i = 0;
    let x = left;

    while(x != 0){
        let lsbX = x & 1;
        part |= (lsbX << i);
         if(lsbX == 1){
               let temp = (2 ** (i+1)) -1;
               if(left + (temp - part) >= right){
                  res |= (1 << i);
               }else{
                  res |= (0 << i);
               }
         }
         i +=1;    
         x = x >> 1;
    }
    return res;
};

console.log(rangeBitwiseAnd(0,0));