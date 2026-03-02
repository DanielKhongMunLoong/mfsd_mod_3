
function validateFormInputs()
{
    // alert("User has clicked the submit form button");
    console.log("User has pressed the submit form button");

    let formInputsFilled = {
        name: false,
        number: false,
        email: false,
        purpose: false,
        question: false
    }

    let formInputsValues = {
        name: "",
        number: "",
        email: "",
        purpose: "",
        question: ""
    }

    const elemEnquiryName = document.getElementById('name');
    const valStrName = String(elemEnquiryName.value);
    formInputsValues.name = valStrName;

    const elemEnquiryPhone = document.getElementById('phone');
    const valStrPhone = String(elemEnquiryPhone.value);
    formInputsValues.number = valStrPhone;

    const elemEnquiryMail = document.getElementById('mail');
    const valStrMail = String(elemEnquiryMail.value);
    formInputsValues.email = valStrMail;

    const elemEnquirySelect = document.getElementById('enquiryTypeSelect');
    const valStrSelect = elemEnquirySelect.options[elemEnquirySelect.selectedIndex].textContent; //.value
    const valDefaultSelect = elemEnquirySelect.options[0].textContent;

    if(valStrSelect === valDefaultSelect)
    {
        console.log("Enquiry select option is empty");
        formInputsValues.purpose = "";
    }
    else
    {
        console.log("Enquiry select option is NOT empty");
        formInputsValues.purpose = valStrSelect;
    }

    const elemEnquiryQn = document.getElementById('feedbackBox');
    const valStrQn = String(elemEnquiryQn.value);
    formInputsValues.question = valStrQn;

    debugFormValues = `Name: ${formInputsValues.name}, Phone: ${formInputsValues.number}, Mail: ${formInputsValues.email}, Purpose: ${formInputsValues.purpose}, Question: ${formInputsValues.question}`;
    console.log(debugFormValues);

    let isAnyEntryEmpty = false;
    let emptyFormEntries = [];

    for (const property in formInputsValues) 
    {
        if(formInputsValues[property] === "")
        {
            isAnyEntryEmpty = true;
            emptyFormEntries.push(String(property) + "\n");
        }
    }

    console.log(emptyFormEntries);

    let notifyLine = "";

    if(isAnyEntryEmpty)
    {
        notifyLine = "The following form entries are empty:\n";
        for (let i = 0; i < emptyFormEntries.length; i++)
        {
            notifyLine += emptyFormEntries[i];
        }
        notifyLine += "\nPlease fill in all form entries and resubmit the form.";
        console.log(notifyLine);
    }
    else
    {
        notifyLine = "You have successfully submitted the following form entry:\n";
        const formDetails = `Name: ${formInputsValues.name}\nPhone: ${formInputsValues.number}\nEmail: ${formInputsValues.email}\nPurpose: ${formInputsValues.purpose}\nQuestion: ${formInputsValues.question}\n`;
        notifyLine += formDetails;
        notifyLine += "\nI will contact you as soon as possible.";
        console.log(notifyLine);
    }
    alert(notifyLine);
}

console.log("Page javascript loading...");

let projCardElems = document.getElementsByClassName("projectNotify");
for (var i = 0; i < projCardElems.length; i++) {
    projCardElems[i].addEventListener("click", function() {
        alert("If you are interested in any projects listed, please contact me using the enquiry form below.");
        console.log("button pressed");
    }); 
}

let formBtnElem = document.getElementById("formSubmit");
formBtnElem.addEventListener("click", validateFormInputs);