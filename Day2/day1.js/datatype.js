// const collegename="ABC College"
// console.log(collegename)
const arr1=[1,2,3];
const arr2=[4,5,6];

const multiply =(arr1,arr2)=>{
    const bigArray = [...arr1,...arr2];
    const result = bigArray.filter((num)=>num%2===0).map((num)=>num*2)
    return result;

};
console.log(multiply(arr1.arr2));
