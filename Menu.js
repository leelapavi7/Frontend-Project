function filterItems(Category) {
    let cards = document.querySelectorAll(".card_image")
    let button = document.querySelectorAll("#filter_btns button")
    cards.forEach((card) => {
        if (Category == "All") {
            card.style.display = "flex"
        } else {
            if (card.classList.contains(Category)) {
                card.style.display = "flex"
            } else {
                card.style.display = "none"
            }
        }

    })
    button.forEach((btn) => {
        btn.classList.remove("active")
    })
    event.target.classList.add("active")
}

// !ADD TO CART FUNCTIONALITY
let cart = []
let cards = document.querySelectorAll(".card_image")

cards.forEach((card) => {
    let name = card.querySelector(".card_img>.card_info>h2").innerText
    let Price = Number(card.querySelector(".card_img .card_info p").innerText.replace("₹", "").replace("/", ""))
    let quanity = card.querySelector(".cart_two .card_quantity .quantity")
    let image = card.querySelector(".card_img aside img").src
    // console.log(name);
    // console.log(Price);
    // console.log(quanity);
    // console.log(image);


    let plusBtn = card.querySelector(".cart_two .card_quantity .plus")
    plusBtn.addEventListener("click", () => {

        quanity.innerText = Number(quanity.innerText) + 1
    })
    let minusBtn = card.querySelector(".cart_two .card_quantity .minus")
    minusBtn.addEventListener("click", () => {
        let current = Number(quanity.innerText)
        if (current > 0){
            quanity.innerText = current - 1
        }
    })

    // !

    let addToCart = card.querySelector(".addToCart button")
    addToCart.addEventListener("click",()=>{
        let qty=Number(quanity.innerText)
        if (qty>0){
            let exitstingItems=cart.find((item)=>{
                return item.name==name
            })
            if(exitstingItems){
                exitstingItems.qty+=qty
            }
            else{
                cart.push({name,qty,Price,image})
                addToCart.style.background="gold"
            }
            updateCart()
        }
        else{
            alert("quantity is 0")
        }
    })

    function updateCart() {
        let totalQty = 0;
        let totalPrice = 0;

        cart.forEach((item) => {
            totalQty += item.qty
            totalPrice += item.Price * item.qty
        })

        let cart_qty = document.getElementById("cart_quantity")
        let cart_price = document.getElementById("cart_price")
        console.log(totalPrice);
        cart_qty.innerText = totalQty
        cart_price.innerText = `₹${totalPrice}`

        let sidebar_items = document.querySelector("#sidebar_items")
        sidebar_items.innerHTML = ""
        cart.forEach((items)=>{
            sidebar_items.innerHTML +=`
            <div class="items_info" style="display:flex; justify-content:center; align-items:center; margin:10px 20px; gap:10px; border:2px solid gold; border-radius:10px;">
            <img src="${items.image}" alt="" height="100px" width=100px style="border-radius:20px">
            <aside style="width:100%">
                <h1 style="font-size:10px;">Product:${items.name}</h1>
                <p style="font-size:10px; font-weight:600;">quanity:${items.qty}</p>
                <h2 style="font-size:10px;">Price:₹${items.Price}</h2>
                <i class="ri-delete-bin-6-line" id="del" style="cursor: pointer;"></i>
                </aside>
            </div>
            <hr> <hr> <hr> 
          `
        })
        let del_list=document.querySelectorAll(".items_info")
        del_list.forEach((item)=>{
            // console.log(item)
            let del_name=item.querySelector("aside h1").innerHTML.replace("Product:","")
            // console.log(del_name);
          let del=item.querySelector("aside i")
          del.addEventListener("click",()=>{
            cart=cart.filter((itm)=>{
                return itm["name"]!==del_name
                
            })
            updateCart()

            

          })
            
        })

    }

})

// !Sidebar functionality
let cart_icon = document.getElementById("card_icon")
let sidebar = document.getElementById("sidebar")
cart_icon.addEventListener("click", () => {
    sidebar.style.right = "0px"
})

let close_sidebar = document.getElementById("close_sidebar")
close_sidebar.addEventListener("click", () => {
    sidebar.style.right = "-350px"
})


