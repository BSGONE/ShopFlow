
// console.log(document.getElementById("tbody"))
let inp = document.getElementById("diff")
let image = document.getElementById("image")
inp.addEventListener("change",()=>{
// image.src=""
if(inp.files.length>0){
    image.src= URL.createObjectURL(inp.files[0])

    image.style.display="block"
}
})

let submit = document.getElementById("submit")
let input1 = document.getElementById("input1")
let skul=document.getElementById("inp56")
let inp2=document.getElementById("inp1")
let op=document.getElementById("dropdown")
let op1=document.getElementById("dropdown1")
let op2=document.getElementById("select")
let user = document.getElementById("user")
let price = document.getElementById("price")
let a2= document.getElementsByClassName("table-btn-action")
let again= localStorage.getItem("set")
let setagain= JSON.parse(again)
let edit = localStorage.getItem("set")!==null
let stockthreshold= document.getElementById("stockthreshold")
let prouductname = document.getElementById("prouductname")
let prouductsku = document.getElementById("prouductsku")
let prouductsku1 = document.getElementById("prouductsku1")
let vaildprice = document.getElementById("vaildprice")
let quantityvalue1 = document.getElementById("quantityvalue1")
let stocksmall = document.getElementById("stocksmall")
let actualop=document.getElementById("op")

let errorop=document.getElementById("errorop")
if (edit && setagain !== null) {
    input1.value = setagain.name;
    user.value=setagain.username1
price.value=setagain.price
skul.value=setagain.sku
inp2.value=setagain.quantity
op.value=setagain.Category
}
   
submit.addEventListener("click",()=>{
    let isvaildname=true
    let isvaildskul=true
    let isvaildskul1=true
    let isvaildprice=true
    let isvaildquantity=true
    let isvaildstock=true
    let isvaildcategory=true
if(input1.value!=''){
    isvaildname=true
    prouductname.textContent=""

}
else {
    prouductname.textContent="pls fill the name of the product"
       isvaildname=false
 
}
    if(skul.value.trim()!=''){
prouductsku.textContent=""

     isvaildskul=true

    }
    else {
prouductsku.textContent="pls fill the sku"
isvaildskul=false
    }
      let skulcheck1 = false;

let pricevallue= Number(price.value)
if(pricevallue<0||pricevallue<=0||pricevallue==""||isNaN(pricevallue)){
isvaildprice=false
vaildprice.textContent="invaild price"

}
else {
vaildprice.textContent=""

    isvaildprice=true
}
let qua= Number(inp2.value)
if(qua==""||isNaN(qua)||!Number.isInteger(Number(qua))||qua<0){

    quantityvalue1.textContent="Invaild quantity"
    isvaildquantity=false

}
else {

    quantityvalue1.textContent=""
    isvaildquantity=true

}
let stockthresholdvalue=Number(stockthreshold.value)
if(stockthreshold.value.trim()===""|| isNaN((stockthresholdvalue))||stockthresholdvalue<0){
    isvaildstock=false
    stocksmall.textContent="Invaild StockThreshold"
}
else {
    stocksmall.textContent=""

    isvaildstock=true
}
if(op.value.trim()==="All Category"){
errorop.textContent="Invaild "
    isvaildcategory=false

}
else{
errorop.textContent=""

isvaildcategory=true
}

    if(isvaildname==true&&isvaildskul==true&&skulcheck1==true&&isvaildprice==true&&isvaildquantity==true&&isvaildstock==true&&isvaildcategory==true){
let rec = localStorage.getItem("products");
    let products = JSON.parse(rec) || [];



let againprod = JSON.parse(localStorage.getItem("products"))

if(edit===true){
products.forEach(e => {
    if (e.sku==setagain.sku){

        e.name=input1.value
        e.username1=user.value
        e.price=price.value
        e.sku=skul.value
        e.quantity=inp2.value
        e.Category=op.value
        e.stockthreshold=stockthreshold.value

    }
localStorage.removeItem("set");
    
});
}

   


else {
    let val1= input1.value                            
let val2=skul.value
let val3 =inp2.value
let val4=op.value
let val5=op1.value
let val6=op2.value
let username= user.value
let priceval=price.value
let stock= stockthreshold.value
prouductname.textContent=""

// console.log(d)
let obj ={

    name: val1,
    username1:username,
    price:priceval,
sku:val2,
quantity :val3,
    Category:val4,
    option1:val5,
    option2:val6,
    stockthreshold:stock
}

products.push(obj);


}
localStorage.setItem("products", JSON.stringify(products));
}

})








let icon = document.getElementsByClassName("bi bi-box")[0]
input1.addEventListener("input",()=>{
    if(input1.value.trim() !== ""){
    icon.style.display="none"
    console.log("dont display")

}
else {
    icon.style.display="block"
    console.log("display")
    
}
})






