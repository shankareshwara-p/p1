// import { createField, editForm } from "../utils/createFieldUtil.js";
// import { validateField } from "../utils/validateFieldUtil.js";

$(document).ready(function () {
    
   
    async function renderFormFields() {
        const contextPath = window.location.pathname.split('/')[1];

        try {

            const types = await $.ajax({
                url: `http://localhost:8080/LeaveManagementSystem/LeaveTypeServlet`,
                type: "GET",
                dataType: "json"
            });

            if (types && types.success && Array.isArray(types.data) && types.data.length > 0) {
                const optionsHtml = types.data.map((option) =>
                    `<option value="${option.id}">${option.name}</option>`).join('');
                const select = $(`
                    <div class="mb-4">
                            <label for="leaveType" class="block mb-2 text-sm font-medium text-gray-900">Leave Type <span class="text-red-500">*</span></label>
                    <select id="leaveType" name="leave_type_id" type = "select" class="block w-full text-gray-900 border rounded-md">
                     ${optionsHtml}
                     </select>

                            <p id = "warning" class = "text-red-500"></p>
                        </div>
                        `);
                // types.data.forEach(type => {
                //         select.append(`<option value="${type}">${type.name}</option>`);
                //     });
                // select.append(optionsHtml);
                $('#applyLeaveForm').append(select);
            }


           const fields = await $.getJSON('../data/dynamic_field_data.json').then(data => data.leaveFields);

            fields.forEach(field => {
                const htmlField = createField(field);
                $('#applyLeaveForm').append(htmlField);

                if (field.inputType === 'radio') {
                    $('input[type="radio"]').simpleButtonRadios();
                }
            });

        } catch (error) {
            console.error("Error fetching data:", error);
            $.toast({
                heading: 'Error',
                text: 'Failed to load form fields or leave types.',
                position: "top-right",
                stack: false,
                icon: 'error',
                textAlign: 'center'
            });
        }
    }


    $('#applyLeaveForm').on('input change', 'input, select, textarea', function () {
        validateField({ $input: $(this) });
    });


    $('#applyLeaveForm').on('submit', function (e) {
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
        const user = JSON.parse(sessionStorage.getItem("user"));
        console.log($form.serialize());
        console.log(`/${contextPath}/EmployeeServlet?emp_id=${user.id}&action=addLeaveRequest`);
        if (allValid) {
            $.ajax({
                url: `/${contextPath}/EmployeeServlet?emp_id=${user.id}&action=addLeaveRequest`,
                type: "POST",
                data: $form.serialize(),
                success: function (response) {
                    if (response.success) {
                        showToast({ heading: 'Success',text: 'applied successfully!',icon: 'success'})
                                for (const field of $form.serializeArray()) {
                                    const $inputElement = $form.find(`[name="${field.name}"]`);
                                    $inputElement.val('');
                                    $inputElement.removeClass('border-green-500');
                                }
                        // $.toast({
                        //     heading: 'Success',
                        //     text: 'Login successfully!',
                        //     position: "top-right",
                        //     stack: false,
                        //     icon: 'success',
                        //     textAlign: 'center',
                        //     width: '300px',
                        //     afterShown: function () {
                        //         console.log("Servlet response:", response);

                        //     },
                        // });
                    } else {
                         showToast({ heading: 'warning',text: response.message,icon: 'warning'})
                       
                    }
                },
                error: function () {
                    showToast({ heading: 'Error',text: warning, icon: 'error'})
                    // $.toast({
                    //     heading: 'Error',
                    //     text: warning,
                    //   position: "top-right",
                    //     stack: false,
                    //     icon: 'error',
                    //     textAlign: 'center',
                    // });
                },
            });
        } else {
            showToast({ heading: 'Warnning',text: warning, icon: 'warning'});
            // $.toast({
            //     heading: 'Wrong',
            //     text: warning,
            //     position: "top-right",
            //     stack: false,
            //     icon: 'error',
            //     textAlign: 'center',
            // });
        }
    });


    renderFormFields();
});