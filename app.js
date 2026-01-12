function updateClock() {

    let now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    let ampm;

    if (h >= 12) {
        ampm = "P.M";
    } else {
        ampm = "A.M";
    }

    if (h > 12) {
        h = h - 12;
    }
    if (h === 0) {
        h = 12;
    }

    if (h < 10) {
        h = "0" + h;
    }
    if (m < 10) {
        m = "0" + m;
    }
    if (s < 10) {
        s = "0" + s;
    }

    document.getElementById("hours").innerText = h;
    document.getElementById("minutes").innerText = m;
    document.getElementById("seconds").innerText = s;
    document.getElementById("ampm").innerText = ampm;
}

updateClock();

setInterval(updateClock, 1000);
