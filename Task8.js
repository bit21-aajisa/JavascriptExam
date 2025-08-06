

function calculateDiscount(price, CustomerType,isHoliday){
    if (price<=5000  ){
        console.log("NO discount");
    }
    else if(price >5000 && CustomerType =="Regular"){
         let discount = 0.05*price;
         let totalprice = price-discount;
         console.log(totalprice);
    }
    else if(price >5000 && CustomerType =="Member"){
         let discount = 0.10*price;
         let totalprice = price-discount;

         console.log(totalprice);
    }
    else if(price >5000 && CustomerType =="VIP"){
         let discount = 0.20*price;
         let extraDiscount =0.05*price;
         let normalDiscount = price-discount;
         let totalpriceWithExtra = price-extraDiscount;

         let totalprice =(price-normalDiscount)-totalpriceWithExtra;

         console.log(totalprice);
    }

}
calculateDiscount(5500, "Regular", true)