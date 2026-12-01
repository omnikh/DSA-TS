function hammingWeight(n: number): number {
const binaryString = n.toString(2);    
let count = 0;
for(let i=0;i<binaryString.length;i++){
     if(binaryString.charAt(i) == '1') count++;
}
return count;
};
let x = 128;
console.log(x.toString(2))