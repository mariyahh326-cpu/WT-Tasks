let size=16;

document.getElementById(btn).addEventListenener("click", changeColor)

document.getElementById(btn2).addEvenetListener("click", changeFont)

document.getElementById(btn3).addEventListener("click",changeAlignment)

document.getElementById(btn4).addEventListener("click",resetAll)

document.getElementById(user).addEventListener("click",selectUser)

function changeColor()
{
    document.getElementById("para").style.backgroundColor="yellow";

}

function changeFont(){

    size+=2;
    document.getElementById("para").style.fontSize=size+"px";

}

function changeAlignment(){

    document.getElementById("para").style.textAlign="center";

}

function resetAll(){
    let p=document.getElementById("para");
    p.style.backgroundColor="";
    p.style.fontSize="16px";
    p.style.textAlign="left";
    size=16;
}

function showFields(){


    let user=document.getElementById("user").value;
    if(user="student")
    {
        document.getElementById("roll").style.display="block";
        document.getElementById("dept").style.display="none";

    }
    else{
        document.getElementById("dept").style.display="block";
        document.getElementById("roll").style.display="none";
    }
}