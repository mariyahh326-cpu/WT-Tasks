size=16;

document.getElementById(btn).addeventListener("click", Calculation)

function Calculation(){
    let price=Number(document.getElementById(price).value);

        let customer=document.getElementById("type").value;

        let discount=0;

      

        if(type="regular"){
            discount=price*0.1;

        }

        else{

            discount=price*0.25;


        }

        let finalPrice=price-discount;

        let result.innerHTML="Original Price=$"+price;



        


}