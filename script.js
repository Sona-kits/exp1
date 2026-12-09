
function calculateGrade() {

    let name = document.getElementById("name").value;

    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);
    let m4 = Number(document.getElementById("m4").value);
    let m5 = Number(document.getElementById("m5").value);

    let marks = [m1, m2, m3, m4, m5];

    if (!name.trim() || marks.some(m => m < 0 || m > 100) ||
        [m1, m2, m3, m4, m5].some(v =>
            document.getElementById("m" + (marks.indexOf(v) + 1)).value === ""
        )) {
        document.getElementById("result").innerHTML =
            "Please enter valid details and marks (0-100).";
        return;
    }

    let total = m1 + m2 + m3 + m4 + m5;
    let average = total / 5;

    let grade;

    if (marks.some(m => m < 35)) {
        grade = "F";
    } else if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else {
        grade = "D";
    }

    document.getElementById("result").innerHTML =
        "Student: " + name +
        "<br>Total: " + total + "/500" +
        "<br>Average: " + average.toFixed(2) +
        "<br>Grade: " + grade;
}
