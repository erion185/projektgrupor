function validateForm(){
    var valid = true;

    var  fname =document.getElementById("fname").value.trim();

    var nameRegex=/^[A-Za-z\s]+$/;

    if(!fname.match(nameRegex)){
        document.getElementById("fname_error").style.display="block";
        document.getElementById("fname").style.borderColor="red";
        valid=false;
    }
    else{
        document.getElementById("fname_error").style.display="none";
        document.getElementById("fname").style.borderColor="black";
    }






    var  lname =document.getElementById("lname").value.trim();

    var nameRegex=/^[A-Za-z\s]+$/;

    if(!lname.match(nameRegex)){
        document.getElementById("lname_error").style.display="block";
        document.getElementById("lname").style.borderColor="red";
        valid=false;
    }
    else{
        document.getElementById("lname_error").style.display="none";
        document.getElementById("lname").style.borderColor="black";
    }









   


    



    






    







   












    var city =document.getElementById("city").value.trim();
    if(!city.match(nameRegex)){
      document.getElementById("city_error").style.display="block";
      document.getElementById("city").style.borderColor ="red";

       valid=false;
   } 
   else {
    document.getElementById("city_error").style.display="none";
    document.getElementById("city").style.borderColor ="black";

   }















   var  email =document.getElementById("email").value.trim();

    var emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!email.match(emailRegex)){
        document.getElementById("email_error").style.display="block";
        document.getElementById("email").style.borderColor="red";
        valid=false;
    }
    else{
        document.getElementById("email_error").style.display="none";
        document.getElementById("email").style.borderColor="black";
    }















    return valid;
}
