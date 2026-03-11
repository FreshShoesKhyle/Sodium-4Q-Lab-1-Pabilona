function validateForm() {
    let clientName = document.forms["shopping-form"]["clientname"].value;
    document.forms["shopping-form"]["clientname"].value = clientName.trim();
    
    if (clientName.trim() === "") {
        alert("Please enter a valid name!");
        return false;
    }

    return true;
}