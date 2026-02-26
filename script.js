let count = 0;

function tambahKeranjang(){
    count++;
    document.getElementById("cart-count").innerText = count;
}

function filterProduk(kategori){
    let produk = document.querySelectorAll(".card");
    produk.forEach(item=>{
        if(kategori==="all"){
            item.style.display="block";
        } else {
            item.style.display = item.classList.contains(kategori) ? "block" : "none";
        }
    });
}