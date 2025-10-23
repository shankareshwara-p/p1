$(document).ready(function () {
    let employees = [];

    
    const table = $("#my-employees-list").DataTable({
        data: [],
        columns: [
            { title: "Email", data: "email" },
            { title: "Name", data: "name" },
            { title: "phone", data: "phone" },
            { title: "city", data: "city" },
            { title: "department", data: "department_name" },
            { title: "department code", data: "department_code" },
            { title: "balance leave", data: "balance_leave"},
            { title: "View Details", data: "view_details" },
        ]
    });

console.log("outside");
    async function renderTableFields() {
        const user = JSON.parse(sessionStorage.getItem("user"));
        try {
            const response = await $.ajax({
                url: `http://localhost:8080/LeaveManagementSystem/ManagerServlet`,
                type: "GET",
                 data: {
                    action: 'getMyEmployees',
                    manager_id: user.id
                },
                dataType: "json"
            });

            console.log(response);
            employees = response;

            if (employees && employees.success && Array.isArray(employees.data) && employees.data.length > 0) {
                table.clear();
                employees.data.forEach((employee) => {
                    table.row.add({
                        email: employee.email ? employee.email : 'N/A',
                        name: employee.name ? employee.name : 'N/A',
                        phone: employee.phone ? employee.phone : 'N/A',
                        city: employee.city ? employee.city : 'N/A',
                        department_name: employee.department_name ? employee.department_name : 'N/A',
                        balance_leave: employee.balance_leave ? employee.balance_leave : 'N/A',
                        department_code: employee.department_code ? employee.department_code :  'N/A',
                        view_details: `
                            <button type="button" title="View Details" 
                                data-id="${employee.id}" 
                                class="employee-view-details w-full text-black border border-gray-300 rounded-md bg-yellow-500 py-2 hover:bg-yellow-700">
                                View Details
                            </button>`,
                    });
                });
                table.draw();
            }

        } catch (error) {
            console.error("Error fetching data:", error);
            $.toast({
                heading: 'Error',
                text: 'Failed to load leave employees.',
               position: "top-right",
                stack: false,
                icon: 'error',
                textAlign: 'center'
            });
        }
    }

    
    $(document).on("click", ".employee-view-details", function (e) {
        e.stopPropagation();
        $("#details-pannel").toggleClass("translate-x-full");

        const id = $(this).data("id");
        const details = employees.data.find(data => data.id === id);

        if (details) {
            $("#details-pannel").html(`
                <div class="p-4 space-y-2 text-sm text-gray-800">
                    <div class="grid grid-cols-2 gap-4 mb-4">
                        <p><b>Employee Name:     <span class = "text-orange-500">${details.name}</span></b></p>
                        <p><b>Email:    <span class = "text-orange-500">${details.email}</span> </b></p>
                        <p><b>Department: <span class = "text-orange-500">${details.phone}</span> </b></p>
                        <p><b>Start Date: <span class = "text-orange-500">${details.department_name}</span></b></p>
                        <p><b>End Date: <span class = "text-orange-500">${details.department_code}</span></b></p>
                        <p><b>Total Days: <span class = "text-orange-500">${details.balance_leave}</span></b></p>
                        <p><b>Leave Type: <span class = "text-orange-500">${details.city}</span></b></p>
                        <p><b>Balance Leave:<span class = "text-orange-500">${details.country}</span></b></p>
                        <p><b>Reason: <span class = "text-orange-500">${details.dob}</span></b></p>
                     
                       
                       
                    </div>
                   
                </div>
            `);
        }
    });

    
    $(document).on("click", function (e) {
        if (!$(e.target).closest("#details-pannel, .view-details").length) {
            $("#details-pannel").addClass("translate-x-full");
        }
    });

    
    $(document).on("click", "#take-action-btn", async function () {
        const leaveId = $(this).data("id");
        const empId = $(this).data("empid");
        const description = $("#manager-description").val().trim();
        const action = $("#manager-action").val();

        if (!action) {
            $.toast({
                heading: 'Warning',
                text: 'Please select an action (Accept or Reject).',
                position: "top-right",
                stack: false,
                icon: 'warning',
                textAlign: 'center'
            });
            return;
        }

        try {
            const response = await $.ajax({
                url: `http://localhost:8080/LeaveManagementSystem/ManagerServlet`,
                type: "POST",
                data: {
                    action: action,
                    leaveemployee_id: leaveId,
                    employee_id: empId,
                    description: description
                },
                dataType: "json"
            });

            if (response.success) {
                $.toast({
                    heading: 'Success',
                    text: `Leave employee ${action === "acceptemployee" ? "accepted" : "rejected"} successfully!`,
                    position: "top-right",
                    stack: false,
                    icon: 'success',
                    textAlign: 'center',
                    width: '300px'
                });
                renderTableFields();
                $("#details-pannel").addClass("translate-x-full");
            } else {
                $.toast({
                    heading: 'Error',
                    text: response.message || 'Something went wrong!',
                   position: "top-right",
                    stack: false,
                    icon: 'error',
                    textAlign: 'center'
                });
            }
        } catch (error) {
            console.error(error);
            $.toast({
                heading: 'Error',
                text: 'Failed to take action on leave employee.',
                position: "top-right",
                stack: false,
                icon: 'error',
                textAlign: 'center'
            });
        }
    });

    renderTableFields();
});