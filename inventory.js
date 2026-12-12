
let rec = localStorage.getItem("products");
let comprec = JSON.parse(rec) || [];

console.log(comprec);
console.log("Products:", comprec.length);


// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(filteredproducts) {

    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    filteredproducts.forEach(e => {

        let tr = document.createElement("tr");
        let td = document.createElement("td");

        let divusername = document.createElement("div");
        let divusersub = document.createElement("div");

        let td3 = document.createElement("td");
        let td4 = document.createElement("td");

        let tablequantity = document.createElement("td");
        let tablecategory = document.createElement("td");
        let tablesku = document.createElement("td");

        let stockin = document.createElement("td");

        // SKU
        tablesku.innerHTML = e.sku;
        tablesku.className = "table-sku";

        // STOCK STATUS
        if (Number(e.quantity) > Number(e.stockthreshold)) {

            stockin.innerHTML = "IN STOCK";
            stockin.style.backgroundColor = "#d1e7dd";
            stockin.style.color = "#0f5132";
            stockin.style.padding = "10px 40px";
            stockin.style.borderRadius = "6px";
            stockin.style.fontSize = "12px";
            stockin.style.fontWeight = "600";
            stockin.style.display = "inline-block";
            stockin.style.margin = "16px";

        } else {

            stockin.innerHTML = "LOW STOCK";
            stockin.style.backgroundColor = "#f8d7da";
            stockin.style.color = "#842029";
            stockin.style.padding = "10px 34px";
            stockin.style.borderRadius = "6px";
            stockin.style.fontSize = "12px";
            stockin.style.fontWeight = "600";
            stockin.style.display = "inline-block";
            stockin.style.margin = "16px";

        }

        // PRODUCT INFORMATION
        divusername.innerHTML = e.username1;
        divusername.className = "table-user-name";

        divusersub.innerHTML = "aniketmajuder15t@gmail.com";
        divusersub.className = "table-user-sub";

        td3.innerHTML = e.name;
        td3.className = "table-product-name";

        td4.innerHTML = e.price;
        td4.className = "table-amount";

        tablequantity.className = "table-quantity";
        tablequantity.innerHTML = e.quantity;

        tablecategory.innerHTML = e.Category;

        // ACTION BUTTONS
        let t = document.createElement("td");

        let d = document.createElement("div");
        d.className = "d-flex justify-content-center gap-1";

        let a1 = document.createElement("a");
        a1.className = "table-btn-action";

        let i1 = document.createElement("i");
        i1.className = "bi bi-eye";

        let a2 = document.createElement("a");
        a2.className = "table-btn-action";

        let i2 = document.createElement("i");
        i2.className = "bi bi-pencil";

        let a3 = document.createElement("a");
        a3.className = "table-btn-action delete";

        let i3 = document.createElement("i");
        i3.className = "bi bi-trash";

        // APPENDING ELEMENTS
        td.append(divusername, divusersub);

        t.append(d);

        a1.append(i1);
        a1.title = "View details";

        a2.append(i2);
        a2.title = "Edit row";

        a3.title = "Delete row";
        a3.append(i3);

        d.append(a1, a2, a3);

        tr.append(
            td,
            td3,
            tablecategory,
            td4,
            tablequantity,
            tablesku,
            stockin,
            t
        );

        tbody.append(tr);


        // EDIT BUTTON
        a2.addEventListener("click", () => {

            a2.href = "page-blank.html";

            localStorage.setItem("set", JSON.stringify(e));

        });


        // DELETE BUTTON
        a3.addEventListener("click", () => {

            let products = JSON.parse(localStorage.getItem("products")) || [];

            products = products.filter(obj => obj.sku !== e.sku);

            localStorage.setItem("products", JSON.stringify(products));

            // Update the main product array
            comprec = products;

            // Reapply all active filters
            applyfilter();

        });

    });

}


// =====================================
// FILTER STATES
// =====================================

let valuesearch = "";
let selected = "All Category";
let selectedStock = "All Status";


// =====================================
// COMBINED FILTER FUNCTION
// =====================================

function applyfilter() {

    let result = comprec;

    // SEARCH BY NAME OR SKU
    result = result.filter(e => {

        return (
            e.name.toLowerCase().includes(valuesearch.toLowerCase()) ||
            String(e.sku).toLowerCase().includes(valuesearch.toLowerCase())
        );

    });


    // CATEGORY FILTER
    if (selected !== "All Category") {

        result = result.filter(e => {

            return e.Category === selected;

        });

    }


    // STOCK STATUS FILTER
    if (selectedStock === "LOW STOCK") {

        result = result.filter(e => {

            return Number(e.quantity) <= Number(e.stockthreshold);

        });

    } else if (selectedStock === "IN STOCK") {

        result = result.filter(e => {

            return Number(e.quantity) > Number(e.stockthreshold);

        });

    }


    // DISPLAY FINAL RESULTS
    displayProducts(result);

}


// =====================================
// SEARCH BAR EVENT LISTENER
// =====================================

let search = document.querySelector(".table-search-input");

search.addEventListener("input", () => {

    valuesearch = search.value;

    applyfilter();

});


// =====================================
// CATEGORY DROPDOWN EVENT LISTENER
// =====================================

let cat = document.querySelectorAll(".dropdown-item");

cat.forEach(e => {

    e.addEventListener("click", () => {

        selected = e.textContent.trim();

        applyfilter();

    });

});


// =====================================
// STOCK DROPDOWN EVENT LISTENER
// =====================================

let stock = document.querySelectorAll(".dropdown-item1");

stock.forEach(s => {

    s.addEventListener("click", () => {

        selectedStock = s.textContent.trim();

        applyfilter();

    });

});


// =====================================
// INITIAL DISPLAY
// =====================================

applyfilter();
