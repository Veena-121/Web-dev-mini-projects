
function clock_u(){
    const now = new Date;
    let h = now.getHours();
    const meridiam = h >= 12? "PM" : "AM";
    h=h%12 || 12;
    h=h.toString().padStart(2,0);
    const m = now.getMinutes().toString().padStart(2,0);
    const s= now.getSeconds().toString().padStart(2,0);
    const timestring = `${h}:${m}:${s} ${meridiam}`;
    document.getElementById('clock').textContent=timestring;
}

clock_u();
setInterval(clock_u,1000);
