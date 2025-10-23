
$(document).ready(function () {
    async function renderFormFields() {
        try {
            const fields = await $.getJSON('../data/dynamic_field_data.json').then((data) => data.loginFields);
            fields.forEach((field) => {
                const htmlField = createField(field);
                $('#loginForm').append(htmlField);
            });

        }
        catch (e) {
            console.log(e);
        }

    }

    $('#loginForm').on('input change', 'input', function () {
        const $input = $(this);
        validateField({ $input });
    });


   $('#loginForm').on('submit', function (e) {
    e.preventDefault();

    const $form = $(this);
    let allValid = true;
    let warning = '';

    for (const field of $form.serializeArray()) {
        const $inputElement = $form.find(`[name="${field.name}"]`);
        const result = validateField({ $input: $inputElement });
        if (!result.valid) {
            allValid = false;
            warning = result.warning;
            break;
        }
    }

    const contextPath = window.location.pathname.split('/')[1];
    console.log($form.serializeArray());

    if (allValid) {
        $.ajax({
            url: `/${contextPath}/AuthServlet`,
            type: "POST",
            data: $form.serialize(),
            success: function (response) {
                if (response.success) {
                    
                    $.toast({
                        heading: 'Success',
                        text: 'Login successfully!',
                        position: "top-right",
                        stack: false,
                        icon: 'success',
                        textAlign: 'center',
                        width: '300px',
                        afterShown: function () {
                            console.log("Servlet response:", response);
                            sessionStorage.setItem('user' , JSON.stringify(response.data));
                             window.location.href = './home.html';
                        },
                    });
                } else {
                    $.toast({
                        heading: response.message,
                        text: warning,
                        position: "top-right",
                        stack: false,
                        icon: 'error',
                        textAlign: 'center',
                    });
                }
            },
            error: function () {
                $.toast({
                    heading: 'Error',
                    text: warning,
                   position: "top-right",
                    stack: false,
                    icon: 'error',
                    textAlign: 'center',
                });
            },
        });
    } else {
        $.toast({
            heading: 'Wrong',
            text: warning,
           position: "top-right",
            stack: false,
            icon: 'error',
            textAlign: 'center',
        });
    }
});
    renderFormFields();
});
