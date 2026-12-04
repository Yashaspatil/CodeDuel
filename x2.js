const student = [
    {
        name: "A",
        marks: { maths: 80, eng: 70, phy: 90 }
    },
    {
        name: "B",
        marks: { maths: 60, eng: 80, phy: 70 }
    },
    {
        name: "C",
        marks: { maths: 90, eng: 85, phy: 95 }
    }
];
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
function classAverage(student){
let avg=0;
for(let i=0;i<student.length;i++){
avg+=studentAverage(student[i]);
}
avg=avg/student.length
return avg;
}
let avg=0
avg=classAverage(student)
console.log(avg)