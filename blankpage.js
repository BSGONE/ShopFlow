
// =====================================
// IMAGE PREVIEW
// =====================================

let inp = document.getElementById("diff");
let image = document.getElementById("image");

if (inp && image) {
    inp.addEventListener("change", () => {
        if (inp.files.length > 0) {
            image.src = URL.createObjectURL(inp.files[0]);
            image.style.display = "block";
        }
    });
}


// =====================================
// GET HTML ELEMENTS
// =====================================

let submit = document.getElementById("submit");

let input1 = document.getElementById("input1");
let skul = document.getElementById("inp56");
let inp2 = document.getElementById("inp1");

let op = document.getElementById("dropdown");
let op1 = document.getElementById("dropdown1");
let op2 = document.getElementById("select");

let user = document.getElementById("user");
let price = document.getElementById("price");

let stockthreshold = document.getElementById("stockthreshold");

let prouductname = document.getElementById("prouductname");
let prouductsku = document.getElementById("prouductsku");
let prouductsku1 = document.getElementById("prouductsku1");
let vaildprice = document.getElementById("vaildprice");
let quantityvalue1 = document.getElementById("quantityvalue1");
let stocksmall = document.getElementById("stocksmall");
let errorop = document.getElementById("errorop");


// =====================================
// EDIT DATA
// =====================================

let again = localStorage.getItem("set");
let setagain = JSON.parse(again);

let edit = setagain !== null;

if (edit) {
    input1.value = setagain.name;
    user.value = setagain.username1;
    price.value = setagain.price;
    skul.value = setagain.sku;
    inp2.value = setagain.quantity;
    op.value = setagain.Category;
    stockthreshold.value = setagain.stockthreshold;

    if (op1) op1.value = setagain.option1 || "";
    if (op2) op2.value = setagain.option2 || "";
}


// =====================================
// ADD / UPDATE PRODUCT
// =====================================

submit.addEventListener("click", (event) => {

    event.preventDefault();

    let isvaildname = true;
    let isvaildskul = true;
    let isvaildprice = true;
    let isvaildquantity = true;
    let isvaildstock = true;
    let isvaildcategory = true;

    let skulcheck1 = false;


    // NAME VALIDATION

    if (input1.value.trim() !== "") {
        prouductname.textContent = "";
    } else {
        prouductname.textContent = "Please fill the name of the product";
        isvaildname = false;
    }


    // SKU VALIDATION

    if (skul.value.trim() !== "") {
        prouductsku.textContent = "";
    } else {
        prouductsku.textContent = "Please fill the SKU";
        isvaildskul = false;
    }


    // DUPLICATE SKU VALIDATION

    let products = JSON.parse(localStorage.getItem("products")) || [];

    if (skul.value.trim() !== "") {

        skulcheck1 = products.some(e => {

            return String(e.sku) === skul.value.trim() &&
                (!edit || String(e.sku) !== String(setagain.sku));

        });

    }

    if (skulcheck1) {
        prouductsku1.textContent = "Duplicate SKU";
    } else {
        prouductsku1.textContent = "";
    }


    // PRICE VALIDATION

    let pricevallue = Number(price.value);

    if (
        price.value.trim() === "" ||
        !Number.isFinite(pricevallue) ||
        pricevallue < 0
    ) {
        isvaildprice = false;
        vaildprice.textContent = "Invalid price";
    } else {
        vaildprice.textContent = "";
    }


    // QUANTITY VALIDATION

    let qua = Number(inp2.value);

    if (
        inp2.value.trim() === "" ||
        !Number.isInteger(qua) ||
        qua < 0
    ) {
        quantityvalue1.textContent = "Invalid quantity";
        isvaildquantity = false;
    } else {
        quantityvalue1.textContent = "";
    }


    // STOCK THRESHOLD VALIDATION

    let stockthresholdvalue = Number(stockthreshold.value);

    if (
        stockthreshold.value.trim() === "" ||
        !Number.isFinite(stockthresholdvalue) ||
        stockthresholdvalue < 0
    ) {
        isvaildstock = false;
        stocksmall.textContent = "Invalid stock threshold";
    } else {
        stocksmall.textContent = "";
    }


    // CATEGORY VALIDATION

    if (op.value.trim() === "All Category") {
        errorop.textContent = "Please select a category";
        isvaildcategory = false;
    } else {
        errorop.textContent = "";
    }


    // =====================================
    // FINAL VALIDATION
    // =====================================

    if (
        isvaildname &&
        isvaildskul &&
        !skulcheck1 &&
        isvaildprice &&
        isvaildquantity &&
        isvaildstock &&
        isvaildcategory
    ) {

        // UPDATE EXISTING PRODUCT

        if (edit) {

            let found = false;

            products.forEach(e => {

                if (String(e.sku) === String(setagain.sku)) {

                    e.name = input1.value.trim();
                    e.username1 = user.value;
                    e.price = pricevallue;
                    e.sku = skul.value.trim();
                    e.quantity = qua;
                    e.Category = op.value;
                    e.stockthreshold = stockthresholdvalue;

                    e.option1 = op1 ? op1.value : "";
                    e.option2 = op2 ? op2.value : "";

                    found = true;
                }

            });

            if (!found) {
                alert("Could not find the product to update.");
                return;
            }

            localStorage.setItem("products", JSON.stringify(products));

            localStorage.removeItem("set");

            edit = false;
            setagain = null;

        }


        // ADD NEW PRODUCT

        else {

            let obj = {

                name: input1.value.trim(),
                username1: user.value,
                price: pricevallue,
                sku: skul.value.trim(),
                quantity: qua,
                Category: op.value,
                option1: op1 ? op1.value : "",
                option2: op2 ? op2.value : "",
                stockthreshold: stockthresholdvalue

            };

            products.push(obj);

            localStorage.setItem("products", JSON.stringify(products));

        }

        alert("Product saved successfully!");

    }

});


// =====================================
// PRODUCT NAME ICON
// =====================================

let icon = document.getElementsByClassName("bi bi-box")[0];

if (icon) {

    input1.addEventListener("input", () => {

        if (input1.value.trim() !== "") {
            icon.style.display = "none";
        } else {
            icon.style.display = "block";
        }

    });

}
let icon2 = document.getElementsByClassName("bi-person")[0];

user.addEventListener("input", () => {
        icon2.style.display = user.value.trim() !== "" ? "none" : "block";
    

});

let icon3 = document.getElementsByClassName("bi-currency-rupee")[0];

if (icon3) {
    price.addEventListener("input", () => {
        icon3.style.display = price.value.trim() !== "" ? "none" : "block";
    });
}
let icon4 = document.getElementsByClassName("bi-exclamation-triangle")[0];

if (icon4) {
    stockthreshold.addEventListener("input", () => {
        icon4.style.display = stockthreshold.value.trim() !== "" ? "none" : "block";
    });
}
let icon5 = document.getElementsByClassName("bi-upc-scan")[0];

if (icon5) {
    skul.addEventListener("input", () => {
        icon5.style.display = skul.value.trim() !== "" ? "none" : "block";
    });
}
let icon6 = document.getElementsByClassName("bi-boxes")[0];

if (icon6) {
    inp2.addEventListener("input", () => {
        icon6.style.display = inp2.value.trim() !== "" ? "none" : "block";
    });
}