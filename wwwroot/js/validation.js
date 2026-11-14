function validate() {
    var fName = fNameOK(); //בדיקת שם פרטי
    var lName = lNameOK(); //בדיקת שם משפחה
    var uEmail = uEmailOK(); //בדיקת אימייל 
    var result = fName && lName && uEmail;
    if (result) {
        alert("Validation OK");
    }
    return false;
}

function fNameOK() {
    var fname = document.getElementById("fName").value;
    if (fname.value.length == 0) {
        alert("!חסר שם פרטי");
        fname.style.borderColor = "red";
        return false;
    }
    return true;
}

function lNameOK() {
    var lname = document.getElementById("lName").value;
    if (lname.value.length == 0) {
        alert("!חסר שם משפחה");
        lname.style.borderColor = "red";
        return false;
    }
    return true;
}

function emailOK() {
    var email = document.getElementById("email").value;
    if (email.value.length == 0) {
        alert("!חסר כתובת אימייל");
        email.style.borderColor = "red";
        return false;
    }
    return true;
}