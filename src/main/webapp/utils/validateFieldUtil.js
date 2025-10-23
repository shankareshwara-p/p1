function validateField(obj) {

    try {
        const $input = $(obj.$input || undefined);
        const students = obj.students || [];
        const value = $input.val();
        const type = $input.attr('type');
        const id = $input.attr('id');
        const name = $input.attr('name');
        let valid = true;
        let warning = ''
        console.log(value, "select");
        // console.log($input.prop('required'));
        if ($input.prop('required') && !value) {
            valid = false;
        } else {
            // console.log(type);
            switch (type) {

                case 'text':

                    if (name === 'date') {
                        break;
                    }
                    if (!/^(?!.*[!@#$%^&&*\d])/.test(value)) {
                        warning = id + ' field should not contains special character and digits'
                        valid = false;
                    }
                    else if (!/^[A-Za-z\s]{2,30}$/.test(value)) {
                        warning = id + ' field length should be greater than 2'
                        valid = false;
                    }
                    if (/^(?=.*[\s]{2,})/.test(value)) {
                        warning = id + ' field not allows more than two space'
                        valid = false;
                    }
                    // valid = /^(?!.*[!@#$%^&&*])[A-Za-z]{2,30}/.test(value);
                    // warning = 'Name field should not contains special character and length should be greater than 2'
                    break;
                case 'email':
                    valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,5}$/i.test(value);
                    warning = "Please type valid email";

                    if (valid) {

                        students.forEach((student) => {
                            // console.log(student[id],value)

                            if (student[id] === value) {
                                warning = "email already exists";
                                valid = false;
                                return ({ warning, valid });
                            }
                        })
                    }
                    break;
                case 'number':
                    valid = /^\d{10}$/.test(value);
                    warning = "Please type valid mobile number";
                    break;
                case 'password':
                    if (name === 'confirm-password') {
                        const passwordVal = $input.closest('#Employee-add-form').find("input[name = 'password']").val();
                        console.log(passwordVal)
                        valid = value === passwordVal && value !== '';
                        warning = "Confirm Password should be equal to Password";
                    }
                    else{
                        
                        if (!/^(?=.*[A-Z])/.test(value)) {
                            warning = 'Password should contains UpperCase'
                            valid = false;
                        }
                        else if (!/(?=.*[a-z])/.test(value)) {
                            warning = 'Password should contains LowerCase'
                            valid = false;
                        }
                        else if (!/(?=.*\d)/.test(value)) {
                            warning = 'Password should contains Digits'
                            valid = false;
                        }
                        else if (!/(?=.*[!@#$%^&*?])/.test(value)) {
                            warning = 'Password should  contains special character'
                            valid = false;
                        }
                        else if (!/[A-Za-z\d!@#$%^&*?]{8,16}/.test(value)) {
                            warning = 'Password length should be greater and lesser than 8 and 16'
                            valid = false;
                        }
                    }

                    // valid = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*?])[A-Za-z\d!@#$%^&*?]{8,16}$/.test(value);
                    // warning = "Password should contains UpperCase , lowerCase , digits , specil characters and greater and lesser than 8 and 16";
                    break;
                case 'confirm-password':
                    const passwordVal = $input.closest('#registrationForm').find("input[type = 'password']").val();
                    console.log(passwordVal)
                    valid = value === passwordVal && value !== '';
                    warning = "Confirm Password should be equal to Password";
                    break;
                case 'select':
                    console.log(value === '', " t/f select");
                    if (value === '') {
                        valid = false;
                        warning = id + " should be select";
                        break;
                    }
                default:
                    warning = "this field should be fill";
            }

        }


        if (valid) {

            $input.removeClass('border-red-500').addClass('border-green-500');
            $input.siblings('#warning').addClass('hidden');

        } else {

            $input.siblings('#warning').html(warning).removeClass('hidden');
            $input.removeClass('border-green-500').addClass('border-red-500');
        }

        return ({ warning, valid });
    }
    catch (e) {
        console.log(e);
    }
};