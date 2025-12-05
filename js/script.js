let chart;

function calc() {
    let f = document.getElementById("func").value;
    let a = parseFloat(document.getElementById("a").value);
    let b = parseFloat(document.getElementById("b").value);
    let steps = parseInt(document.getElementById("steps").value);

    if (!f || isNaN(a) || isNaN(b)) {
        document.getElementById("result").innerText = "❌ الرجاء إدخال البيانات بشكل صحيح.";
        return;
    }

    let h = (b - a) / steps;
    let sum = 0;
    let xValues = [];
    let yValues = [];

    let stepsText = "خطوات الحل:\n";
    stepsText += نحسب عرض الفترة: h = (b - a) / n = (${b} - ${a}) / ${steps} = ${h}\n\n;

    try {
        for (let i = 0; i < steps; i++) {
            let x = a + i * h;
            let y = eval(f.replace(/x/g, x));

            xValues.push(x);
            yValues.push(y);

            sum += y;
        }
    } catch (e) {
        document.getElementById("result").innerText = "❌ هناك خطأ في كتابة الدالة.";
        return;
    }

    let integral = sum * h;

    document.getElementById("result").innerText =
        "نتيجة التكامل = " + integral;

    stepsText += "نجمع قيم الدالة لكل فترة.\n";
    stepsText += المجموع النهائي = ${sum}\n;
    stepsText += التكامل = مجموع القيم × h = ${integral}\n;

    document.getElementById("stepsBox").innerText = stepsText;

    drawGraph(xValues, yValues);
}

function copyResult() {
    navigator.clipboard.writeText(document.getElementById("result").innerText);
    alert("تم نسخ النتيجة ✔");
}

function downloadJSON() {
    let data = {
        function: document.getElementById("func").value,
        result: document.getElementById("result").innerText
    };
    let blob = new Blob([JSON.stringify(data, null, 4)], { type: "application/json" });
    let url = URL.createObjectURL(blob);

    let link = document.createElement("a");
    link.href = url;
    link.download = "integral_result.json";
    link.click();
}

function drawGraph(x, y) {
    if (chart) chart.destroy();

    const ctx = document.getElementById("graph").getContext("2d");

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: x,
            datasets: [{
                label: "f(x)",
                data: y,
                borderWidth: 2,
                fill: true
            }]
        },
        options: {
            responsive: true
        }
    });
}