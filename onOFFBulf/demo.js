function f1(){
    var b=document.getElementById("btn").value;
    if(b=="ON"){
        document.getElementById("img1").src="bulf on.jpg";
        document.getElementById("btn").value="OFF";
    }
    else{
        document.getElementById("img1").src="bulf off.jpg";
        document.getElementById("btn").value="ON";

    }
}