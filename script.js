const endDate = new Date("5 nov 2025 06:49:56").getTime();
let startDate = new Date().getTime();

function updateTimer(){
    const now = new Date().getTime();
    const timeCovered = now - startDate;
    const timePending = endDate - now;

    // calculate days, hrs, mins, secs
    // 1 day = 24 * 60 * 60 * 1000 mili sec
    const oneDayInMillis = 24 * 60 * 60 * 1000;
    const oneHourInMillis = 60 * 60 * 1000;
    const oneMinutInMillis = 60 * 1000;
    const oneSecondInMillis = 1000;

    const days = Math.floor(timePending / oneDayInMillis);

    const hrs = Math.floor((timePending % oneDayInMillis) / oneHourInMillis);

    const mins = Math.floor((timePending % oneHourInMillis) / oneMinutInMillis);

    const secs = Math.floor((timePending % oneMinutInMillis) / oneSecondInMillis);

    // populate in UI
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hrs;
    document.getElementById("minutes").textContent = mins;
    document.getElementById("seconds").textContent = secs;

    // calculate the percentage of progress bar
    const totalTime = endDate - startDate;
    const percentageTime = (timeCovered / totalTime) * 100;
    document.getElementById("progress-bar").style.width = percentageTime + "%";

    if(timePending < 0){
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "EXPIRED";
        document.getElementById("progress-bar").style.width = "100%";
    }
}

let x = setInterval(updateTimer, 1000);