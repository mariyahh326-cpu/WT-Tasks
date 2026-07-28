function validateForm(){

    console.log("Version 2 loaded");
    let hasErr=false;
    const name=document.getElementById("name").value.trim();
    const age=document.getElementById("age").value;
    const email=document.getElementById("email").value.trim();
    const pass=document.getElementById("pass").value;
    const cPass=document.getElementById("cPass").value;
    const maleB=document.getElementById("male");
    const femaleB=document.getElementById("female");
    const cricketS=document.getElementById("cricket");
    const footballS=document.getElementById("football");
    const country=document.getElementById("country").value;
    const pic=document.getElementById("pic");



    const nameErr = document.getElementById("nameErr");
    const ageErr = document.getElementById("ageErr");
    const emailErr = document.getElementById("emailErr");
    const passErr = document.getElementById("passErr");
    const cPassErr = document.getElementById("cPassErr");
    const genderErr = document.getElementById("genderErr");
    const sportsErr = document.getElementById("sportsErr");
    const countryErr = document.getElementById("countryErr");
    const picErr = document.getElementById("picErr");


    nameErr.innerHTML="";
    ageErr.innerHTML="";
    emailErr.innerHTML="";
    passErr.innerHTML="";
    cPassErr.innerHTML="";
    genderErr.innerHTML="";
    sportsErr.innerHTML="";
    countryErr.innerHTML="";
    picErr.innerHTML="";



    if(name===""){
        nameErr.innerHTML="namecannot be empty";
        hasErr=true;

    }

    if(age===""){
        ageErr.innerHTML="age cannot be empty";
        hasErr=true;

    }
    else{
        if(age<18){
            ageErr.innerHTML="age must be over 18";
            hasErr=true;
        }
    }

    if(email===""){
        emailErr.innerHTML="email cannot be empty";
        hasErr=true;

    }
   

    if(pass===""){
        pass.innerHTML="password cannot be empty";
        hasErr=true;
    }

    if(cPass!==pass){

        cpassErr.innerHTML="Password does not match";
        hassErr=true;
    }

   
    if(!maleB.checked && !femaleB.checked){

        genderErr.innerHTML="Gender must be selected";
        hasErr=true;

    }
    else{
        if(maleB.checked)
        {
            gender=maleB.value;

        }

        else{
            gender=femaleB.value;
        }
        console.log(gender);
    }


    if(!cricketS.checked && !footballS.checked){

        sportsErr.innerHTML="Seelectr sports";
        hasErr=true;

    }
    else{
        if(cricketS.checked)
        {
            favSports=cricketS.value;

        }
        else{
            favSports=footballS.value;
        }
        console.log(favSports);
    }


    











}