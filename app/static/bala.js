let studentmainadd=document.getElementById("maintable")
let cre=document.getElementById("createbtn")
let ed=document.getElementById("edbtn")
let emp_data={}
// document.addEventListener("DOMContentLoaded", () => {
//   fet();
// });

function delete_st(emp_id){
      fetch(`http://127.0.0.1:8000/deletestudent/${emp_id}/`,{
      method:'DELETE'})
      .then((res)=>res.json())
      .then((res)=>{
         console.log(res)
         fet()
      }
   )
}

function edit_stu(emp_id,emp_name,emp_age,emp_dep,emp_college){
   document.getElementById('name').value=emp_name
   document.getElementById("age").value=emp_age
   document.getElementById('department').value=emp_dep
   document.getElementById('college').value=emp_college
   cre.style.display="none"
   ed.style.display='inline-block'
   ed.addEventListener('click',function (){
   let n =document.getElementById('name').value
   let a=document.getElementById("age").value
   let d=document.getElementById('department').value
   let c=document.getElementById('college').value
   let emp_data={
    name:n,
    age:a,
    department:d,
    college:c,
   }
   fetch(`http://127.0.0.1:8000/updatestudent/${emp_id}/`,{
      method:'PUT',
      headers:{
         'Content-Type':'application/json'
      },
      body:JSON.stringify(emp_data)
   })
   .then((res)=>res.json())
   .then((res)=> {
      console.log(res)
      fet()
   })
   document.getElementById('name').value=""
   document.getElementById("age").value=""
   document.getElementById('department').value=""
   document.getElementById('college').value=""
   
})
}



cre.addEventListener('click',function(e){
    e.preventDefault(); 
   let n =document.getElementById('name').value
   let a=document.getElementById("age").value
   let d=document.getElementById('department').value
   let c=document.getElementById('college').value
   let emp_data={
    name:n,
    age:a,
    department:d,
    college:c,
   }
  
   fetch('http://127.0.0.1:8000/addstudent/',{
     method:'POST',
     headers:{
        "Content-Type":"application/json"
     },
     body:JSON.stringify(emp_data)
   })
   .then(res=>res.json())
   .then(res=>{
    console.log(res)
    fet()
    
   })
   .catch(err=>console.log(err))
   document.getElementById('name').value=""
   document.getElementById("age").value=""
   document.getElementById('department').value=""
   document.getElementById('college').value=""
})


function  fet(){
      cre.style.display="inline-block"
     ed.style.display='none'
     studentmainadd.innerHTML=''
     fetch('http://127.0.0.1:8000/getstudent/')
     .then(res=> res.json())
     .then(res=>{
   
      data=res.Students
      bodyTH=document.createElement('tr')
      bodyTH.innerHTML=`
      <th>name</th>
      <th>age</th>
      <th>department</th>
      <th>college</th>
      <th>operations</th>`
      studentmainadd.append(bodyTH)
     for(i=0;i<data.length;i++){  
      //   console.log(data[i].name)
        let studentsubadd=document.createElement('tr')
        studentsubadd.style.background='red'
        studentsubadd.style.color='black'
        studentsubadd.innerHTML=`
         <td>${data[i].name}</td>
         <td>${data[i].age}</td>
         <td>${data[i].department}</td>
         <td>${data[i].college}</td>
         <td>
         <button onclick="edit_stu(${data[i].id},'${data[i].name}','${data[i].age}','${data[i].department}','${data[i].college}')">Edit</button>
         <button onclick="delete_st(${data[i].id})">Delete</button>
         </td>`
      studentmainadd.append(studentsubadd)
     }
   
    })
     .catch(err=>console.log(err))
}
fet()