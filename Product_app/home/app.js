
let main = document.querySelector("main")
let searchInput = document.querySelector("input");
let searchBtn = document.querySelector("button");

let getData = async()=>{

    try{

        let res =  await fetch("https://fakestoreapi.com/products")
        let data =await res.json()
        // console.log(data)


       data.map((ele)=>{

           let div = document.createElement("div")
           div.classList.add("card")
           console.log(ele)

            div.innerHTML = ` 
                               <img  src= ${ele.image} >
                              <h3> Product Name : ${ele.title.slice(0,29)} . . . . </h3>
                              <h3> Price is : ${ele.price} $ </h3> 
                              <h3> Rating is : ${ele.rating.rate}</h3> `

           main.append(div)
       })

    }
    catch(err)
    {
        console.log(err)
    }
}

searchBtn.addEventListener("click", () => {
  let searchValue = searchInput.value.toLowerCase().trim();
  let cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    if (searchValue === "") {
      // If search box is empty, show all cards
      card.style.display = "block";
    } else if (card.innerText.toLowerCase().includes(searchValue)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});


getData();