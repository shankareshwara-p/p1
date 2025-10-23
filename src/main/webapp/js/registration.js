import { createField, editForm } from "./utils/createFieldUtil.js";
import { validateField } from "./utils/validateFieldUtil.js";
import { addLocalStorage } from "./utils/storageUtil.js";
$(document).ready(function () {
    var fields;
    var email;
    async function renderFormFields() {
         fields = await $.getJSON('./data/Registration_field_details.json').then((data) => data.fields);

        fields.forEach((field) => {
            const htmlField = createField(field);
            $('#registrationForm').append(htmlField);
            if (field.inputType === 'radio') {

                $('input[type="radio"]').simpleButtonRadios();
            }
        });
        const params = new URLSearchParams(window.location.search)
         email = params.get("email");
        console.log(email);
        if (email) {

            let students = JSON.parse(localStorage.getItem('students')) || [];
            let student = students.find((student) => student.email === email);


           editForm({fields : fields , store : student });
            $('.submit').html('Update');
            $('#dashboard').removeClass('hidden');
            $('#signIn').addClass('hidden');
            $('.loginBtm').addClass('hidden');
            $('.registerHeader').html('Edit Profile')
        }


    }

    $('#registrationForm').on('input change', 'input, select, textarea', function () {
        const $input = $(this);
        
        validateField({ $input });  
    });

    $('#registrationForm').on('submit', function (e) {
        e.preventDefault();
        let allValid = true;
        console.log('submit')
        let students = JSON.parse(localStorage.getItem('students')) || [];
        const index = students.findIndex((student ) => 
            student.email === email);
       
        let  student = index !== -1 ? students[index] : {};
        let warning = '';
        $('#registrationForm input, #registrationForm select, #registrationForm textarea').each(function () {
            // console.log("final submission" , this);
            let  fieldStatus = validateField({ $input: this, students });
            if(fieldStatus.warning === 'email already exists' && index !== -1){
                console.log("bug")
                fieldStatus.valid = true;
            }
            if (!fieldStatus.valid) {
                allValid = false;
                warning = fieldStatus.warning;
            }
            else {
                if ($(this).attr('type') === 'radio') {
                    console.log("radio", this)
                    if ($(this).is(':checked')) {
                        student[$(this).attr('name')] = $(this).val();
                    }
                }
                else {
                    student[$(this).attr('id')] = $(this).val();

                }
            }
        });
        console.log(student);
        const msg = email ? "edited Successfully" : "Register successfully!"
        if (allValid) {
            $.toast({
                heading: 'Success',
                text: msg,
                position: 'top-center',
                stack: false,
                icon: 'success',
                textAlign: 'center',
                width: '300px',
                afterShown: function () {

                    index === -1 ? students.push(student) : students[index] = student;
                    addLocalStorage({ key: 'students', value: students })
                    addLocalStorage({ key: 'currentUser', value: student })
                },
                afterHidden: function () {
                    window.location.href = './dashboard.html';
                },
            })
            console.log(students);
            // alert('Form submitted successfully!');
        }
        else {
            $.toast({
                heading: 'Wrong',
                text: warning,
                position: 'top-center',
                stack: false,
                icon: 'error',
                textAlign: 'center'
            });
        }

    });

    renderFormFields();
});