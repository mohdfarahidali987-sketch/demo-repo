function findSum(n){
    let sum=0;
    for(let i=1;i<n;i++){
        sum+=i;
        
    }
    return sum;
}
function findSumTill100(){
console.log(findSum(4));
}
  setTimeout(findSumTill100,500);
console.log( "this line execute first");