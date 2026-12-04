const student={
    marks:{maths:10,
    eng:20,
    phy:30}
};
function studentAverage(student){
const arr=Object.values(student.marks);
let n=arr.length
let sum=0
for(let i=0;i<n;i++){
sum+=arr[i];
}
sum=sum/n;
return sum;
}
let sum=studentAverage(student)
console.log(sum)