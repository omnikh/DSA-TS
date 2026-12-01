function isSubsequence(s: string, t: string): boolean {
     if(s.length == 0 && t.length == 0) return true;  
     if(!(s.length <= t.length && s.length != 0)) return false;

     let index = 0;
     let searchChar : String = s.charAt(index);
     for(let i = 0; i< t.length;i++){
          if(t.charAt(i) == searchChar){
             index++;
             if(index < s.length) searchChar = s.charAt(index); 
          }    
     }
     if(index == s.length) return true
    return false;
};

console.log(isSubsequence("omniik","omvamannikharge"))