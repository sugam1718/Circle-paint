var canvas = document.getElementById("c");
var ctx = canvas.getContext("2d");
function size() { canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; }
function r(a, b) { return Math.random() * (b - a) + a; }
function col() { return "hsl(".concat(Math.floor(r(0, 360)), " ").concat(Math.floor(r(60, 100)), "% ").concat(Math.floor(r(35, 70)), "%)"); }
function dot(x, y, rad, fill, lw, stroke) {
    if (lw === void 0) { lw = 0; }
    if (stroke === void 0) { stroke = ""; }
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (lw > 0) {
        ctx.lineWidth = lw;
        ctx.strokeStyle = stroke;
        ctx.stroke();
    }
}
function paint() {
    size();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var n = Math.floor((canvas.width * canvas.height) / 3800);
    for (var i = 0; i < n; i++) {
        var R = r(10, 90);
        var x = r(R, canvas.width - R);
        var y = r(R, canvas.height - R);
        dot(x, y, R, col());
        if (Math.random() < 0.35)
            dot(x, y, R * r(0.22, 0.48), "white");
        if (Math.random() < 0.35)
            dot(x, y, R * r(0.05, 0.12), col());
        if (Math.random() < 0.25)
            dot(x, y, R * r(0.72, 0.96), "transparent", r(3, 9), col());
    }
}
document.getElementById("refresh").addEventListener("click", paint);
window.addEventListener("resize", paint);
paint();
