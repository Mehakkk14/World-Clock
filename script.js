
a = new Date();
setInterval(function () {
    a = new Date();
    document.getElementById('time').innerHTML = a.toLocaleTimeString();
}, 1000);