let form=document.querySelector("form")

//console.log(form);


form.addEventListener("submit",(e)=>{
    e.preventDefault()
    
    
    
    let logname=document.getElementById("ip1").value
    let logpass=document.getElementById("ip2").value

    console.log(logname,logpass);

     let userName=localStorage.getItem("userName")
      let passWord=localStorage.getItem("passWord")
    
    if(logname==userName && logpass==passWord){

        alert("login Sucessfull")
         open("./home/index.html")

    }else{
        alert("wrong Username or Password")
    }

    alert("signup done")

     

})




