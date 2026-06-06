let totalItems = 5
let inCart = 0
let price=0
function purchase(itemNo)
{
    console.log(itemNo)
    totalItemDiv=document.querySelector("#totalItemDiv")
    totalItemDiv.innerHTML= "Total Items :  "+(totalItems-1)
    totalItems=totalItems-1
    document.querySelector("body").append(totalItemDiv)
    CartDiv=document.querySelector("#CartDiv")
    inCart=inCart+1
    //CartDiv.innerHTML = "Added Items : "+(inCart)+"<br/> Item List <br/>"
    if (itemNo === 1)
    {
        CartDiv.innerHTML += "Mouse 500 <br/>"
        remove= document.getElementById("mouse")
        price= price + 500
        // CartDiv.innerHTML += "Total Cost of Cart : "+(price)+" <br/>"
        remove.remove()

    }
    if (itemNo === 2)
    {
        CartDiv.innerHTML += "Laptop 100000 <br/>"
        remove= document.getElementById("Laptop")
        price= price+100000
        // CartDiv.innerHTML += "Total Cost of Cart : "+(price)+" <br/>"
        remove.remove()
    }
    if (itemNo === 3)
    {
        CartDiv.innerHTML += "  <br/>Keyboard 450 <br/>"
        remove= document.getElementById("Keyboard")
        price =  price + 450
        // CartDiv.innerHTML += "Total Cost of Cart : "+(price)+" <br/>"
        remove.remove()
    }
    if (itemNo === 4)
    {
        CartDiv.innerHTML += "Earphones 50 <br/>"
        price = price + 50
        remove= document.getElementById("Earphones")
        // CartDiv.innerHTML += "Total Cost of Cart : "+(price)+" <br/>"
        remove.remove()
    }
    if (itemNo === 5)
    {
        CartDiv.innerHTML += "Mobile 50000 <br/>"
        price = price + 50000
        remove= document.getElementById("Mobile")
        // CartDiv.innerHTML += "Total Cost of Cart : "+(price)+" <br/>"
        remove.remove()
    }
    CartDiv.innerHTML += "Total Cost of Cart : "+(price)+" <br/>"
    document.querySelector("body").append(totalItemDiv)
    
    
}