/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  console.log(arr.map(array=>array.profession==="developer"));
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach(function(element,index,array){
    if(element.profession==="developer"){
      console.log(element);
    }
  })

}

function addData() {
  //Write your code here, just console.log
  let b=[{id:4, name:"susan", age:"20", profession:"intern"}];
  arr=[...arr,...b];
  console.log(arr)
}

function removeAdmin() {
  //Write your code here, just console.log
 let arr1=arr.filter(element=>element.profession!=="admin");
  console.log(arr1);
}

function concatenateArray() {
  //Write your code here, just console.log
    let b=[{id:4, name:"susan", age:"20", profession:"intern"},
  {id:5, name:"andie", age:"23", profession:"developer"},
{id:6, name:"john", age:"22", profession:"intern"}];
  let c=arr.concat(b);
  console.log(c);
}

