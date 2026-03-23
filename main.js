function checkkWh() {
    let kWh = Number(document.getElementById("kwhInput").value);

if(kWh >= 0 && kWh <= 100) {
    document.getElementById("kwhInput").style.borderColor = "green";
    window.alert("Discounted electricity rates");    
} 

else if(kWh >= 101 && kWh <= 200) {
    document.getElementById("kwhInput").style.borderColor = "green";
    window.alert("Normal residential rate");    
} 

else if(kWh >= 201 && kWh <= 300) {
    document.getElementById("kwhInput").style.borderColor = "green";
    window.alert("Typical electricity usage");    
} 

else if(kWh >= 301 && kWh <= 500) {
    document.getElementById("kwhInput").style.borderColor = "green";
    window.alert("Higher electricity usage");    
} 

else if(kWh < 500) {
    document.getElementById("kwhInput").style.borderColor = "red";
    window.alert("Heavy electricity users");
}
}