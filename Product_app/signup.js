let form=document.querySelector("form")

//console.log(form);


form.addEventListener("submit",(e)=>{
    e.preventDefault()
    
    
    
    let username=document.getElementById("ip1").value
    let password=document.getElementById("ip2").value

    console.log(username,password);


    localStorage.setItem("userName",username)
    localStorage.setItem("passWord",password)
    
    document.getElementById("ip1").value=""
    document.getElementById("ip2").value=""
      
    alert("signup done")

    open("./login.html"); // Correct way

})




