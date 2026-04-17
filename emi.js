function handleAmountChange(){

    document.getElementById("txtAmount").value = document.getElementById("rangeAmount").value;

    CalculateEMI();

}



function handleYearChange(){

    document.getElementById("txtYears").value = document.getElementById("rangeYears").value;

    CalculateEMI();

}



function handleRateChange(){

    document.getElementById("txtRate").value = document.getElementById("rangeRate").value;

    CalculateEMI();

}



function CalculateEMI(){

    var P = parseInt(document.getElementById("txtAmount").value);

    var R = parseFloat(document.getElementById("txtRate").value)/12/100;

    var N = parseInt(document.getElementById("txtYears").value*12);

    var EMI = P * R * (Math.pow(1+R,N))/(Math.pow(1+R,N))-1;  

    document.getElementById("lblResult").innerHTML = EMI.toLocaleString('en-in',{style:'currency', currency:'INR', minimumFractionDigits:0, maximumFractionDigits:0})  

}


