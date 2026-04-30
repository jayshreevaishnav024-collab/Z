function addNotice() {
    let input = document.getElementById("noticeInput").value;
    let li = document.createElement("li");
    li.textContent = input;
    document.getElementById("noticeList").appendChild(li);
}

function addEvent() {
    let date = document.getElementById("date").value;
    let event = document.getElementById("event").value;

    let li = document.createElement("li");
    li.textContent = date + " - " + event;

    document.getElementById("eventList").appendChild(li);
}

function markAttendance() {
    let name = document.getElementById("studentName").value;
    let status = document.getElementById("status").value;

    let li = document.createElement("li");
    li.textContent = name + " - " + status;

    document.getElementById("attendanceList").appendChild(li);
}