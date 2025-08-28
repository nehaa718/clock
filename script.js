const time = document.getElementById("time");
const timeformat = document.getElementById("timeformat");
const dayElement = document.getElementById("day");
const dateElement = document.getElementById("date");

document.addEventListener("DOMContentLoaded", () => {
    setInterval(showTime, 1000);
    showTime(); // start me bhi call
});

const showTime = () => {
    let now = new Date();

    // Time
    let hours = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    let format = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // 12-hour format

    hours = hours < 10 ? `0${hours}` : hours;
    min   = min   < 10 ? `0${min}`   : min;
    sec   = sec   < 10 ? `0${sec}`   : sec;

    time.innerHTML = `${hours} : ${min} : ${sec}`;
    timeformat.innerHTML = format;

    // Day
    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    dayElement.innerHTML = days[now.getDay()];

    // Date
    const months = ["January","February","March","April","May","June","July","August",
                    "September","October","November","December"];
    let dayNum = now.getDate();
    let month = months[now.getMonth()];
    let year = now.getFullYear();

    dateElement.innerHTML = `${dayNum} ${month}, ${year}`;
};
