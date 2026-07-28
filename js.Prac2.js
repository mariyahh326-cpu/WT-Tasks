size=16;

document.getElementById("color").addEventListener("click", changeColor)

document.getElementById("increase").addEvenetListener("click", changeWidth)

document.getElementById("hide").addEvenetListener("click", hidingPara)

document.getElementById("reset").addEvenetListener("click", resetAll)

function changeColor(){

    document.getElementById("para").style.backgroundColor="blue";

}

function changeWidth(){

    size+=50;

    document.getElementById("para").style.paraWidth=size+"px";

}

function hidingPara(){
    document.getElementById("para").style.display="none";

}

function resetAll()
{
    let p=document.getElementById("para")
    p.style.changeColor="";
    p.style.changeWidth=16;
    p.style.hidingPara="";
    
}

function showFields(){
    document.getElementById("type").value;
    if(type==manager)
    {
        document.getElementById("manager").style.display="block";
        document.getElementById("staff").style.display="none";

        
    }
    else{
        document.getElementById("staff").style.display="block";
        document.getElementById("manager").style.display="none";
    }



}