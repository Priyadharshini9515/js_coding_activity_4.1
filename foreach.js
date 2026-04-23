const employees =[
    {name:'b',salary:100000},
    {name:'c',salary:125000},
    {name:'d',salary:150000}
] 
  let totalSalary=0; 
//      for(let i=0;i<employees.length;i++)
//     {
//         totalSalary=totalSalary+employees[i].salary
//     }

// console.log(totalSalary)


employees.forEach(add)
  function add(value) 
    {
        totalSalary=totalSalary+value.salary
    }

console.log(totalSalary)
