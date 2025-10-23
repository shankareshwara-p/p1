$(document).ready(function () {
    let requests = [];

    
    const table = $("#my-leaves").DataTable({
        data: [],
        columns: [
            { title: "Start Date", data: "start_date" },
            { title: "End Date", data: "end_date" },
            {title: "total days", data: "total_days"},
            { title: "Leave Type", data: "leave_type" },
            { title: "Reason", data: "reason" },
            { title: "Status", data: "status" },
        ]
    });

    
    async function renderTableFields() {
        const user = JSON.parse(sessionStorage.getItem("user"));
        try {
            const response = await $.ajax({
                url: `http://localhost:8080/LeaveManagementSystem/EmployeeServlet`,
                type: "GET",
                dataType: "json",
                data: {
                    emp_id: user.id,
                    action: "getEmployeeLeaveRequests"
                },
            });

            console.log(response);
            requests = response;

            if (requests && requests.success && Array.isArray(requests.data) && requests.data.length > 0) {
                table.clear();
                requests.data.forEach((request) => {
                    table.row.add({
                        start_date: request.start_date ? request.start_date : 'N/A',
                        end_date: request.end_date ? request.end_date : 'N/A',
                        total_days: request.totalDays ? request.totalDays : 'N/A',
                        leave_type: request.leave_name ? request.leave_name : 'N/A',
                        reason: request.reason ? request.reason :  'N/A',
                        status:
                            request.status === 'Pending'
                                ? `<p class='text-blue-500'>${request.status}</p>`
                                : request.status === 'Rejected'
                                    ? `<p class='text-red-500'>${request.status}</p>`
                                    : `<p class='text-green-500'>${request.status}</p>`
                        
                    });
                });
                table.draw();
            }

        } catch (error) {
            console.error("Error fetching data:", error);
            $.toast({
                heading: 'Error',
                text: 'Failed to load leave requests.',
                position: "top-right",
                stack: false,
                icon: 'error',
                textAlign: 'center'
            });
        }
    }

    
    // $(document).on("click", ".view-details", function (e) {
    //     e.stopPropagation();
    //     $("#details-pannel").toggleClass("translate-x-full");

    //     const id = $(this).data("id");
    //     const details = requests.data.find(data => data.id === id);

    //     if (details) {
    //         $("#details-pannel").html(`
    //             <div class="p-4 space-y-2 text-sm text-gray-800">
    //                 <div class="grid grid-cols-1  lg:grid-cols-2  gap-4 mb-4">
    //                     <p><b>Employee Name:     <span class = "text-orange-500">${details.employeeName}</span></b></p>
    //                     <p><b>Email:    <span class = "text-orange-500">${details.email}</span> </b></p>
    //                     <p><b>Department: <span class = "text-orange-500">${details.departmentName}</span> </b></p>
    //                     <p><b>Leave Type: <span class = "text-orange-500">${details.leaveType}</span></b></p>
    //                     <p><b>Start Date: <span class = "text-orange-500">${details.startDate}</span></b></p>
    //                     <p><b>End Date: <span class = "text-orange-500">${details.endDate}</span></b></p>
    //                     <p><b>Total Days: <span class = "text-orange-500">${details.totalDays}</span></b></p>
    //                     <p><b>Balance Leave:<span class = "text-orange-500">${details.balanceLeave}</span></b></p>
    //                     <p><b>Reason: <span class = "text-orange-500">${details.reason}</span></b></p>
                     
    //                     <p><b>Status: <span class = "text-orange-500">${details.status}</span></b></p>
                       
    //                 </div>
    //                 <label class="block mt-3 font-semibold">Select Action:</label>
    //                 <select id="manager-action" class="border border-gray-300 w-full p-2 rounded-md">
    //                     <option value="">-- Select --</option>
    //                     <option value="acceptRequest">Accept</option>
    //                     <option value="rejectRequest">Reject</option>
    //                 </select>
    //                 <label class="block mb-1 font-semibold">Manager Description:</label>
    //                 <textarea id="manager-description" rows="3" class="border border-gray-300 w-full p-2 rounded-md"></textarea>


    //                 <div class="flex justify-center mt-4">
    //                     <button id="take-action-btn" 
    //                         data-id="${details.id}" 
    //                         data-empid="${details.employeeId}"
    //                         class="px-4 py-2 bg-orange-500 text-white rounded hover:bg-blue-600">
    //                         Take Action
    //                     </button>
    //                 </div>
    //             </div>
    //         `);
    //     }
    // });

    
    // $(document).on("click", function (e) {
    //     if (!$(e.target).closest("#details-pannel, .view-details").length) {
    //         $("#details-pannel").addClass("translate-x-full");
    //     }
    // });

    
    // $(document).on("click", "#take-action-btn", async function () {
    //     const leaveId = $(this).data("id");
    //     const empId = $(this).data("empid");
    //     const description = $("#manager-description").val().trim();
    //     const action = $("#manager-action").val();

    //     if (!action) {
    //         $.toast({
    //             heading: 'Warning',
    //             text: 'Please select an action (Accept or Reject).',
    //             position: 'top-center',
    //             stack: false,
    //             icon: 'warning',
    //             textAlign: 'center'
    //         });
    //         return;
    //     }

    //     try {
    //         const response = await $.ajax({
    //             url: `http://localhost:8080/LeaveManagementSystem/ManagerServlet`,
    //             type: "POST",
    //             data: {
    //                 action: action,
    //                 leaveRequest_id: leaveId,
    //                 employee_id: empId,
    //                 description: description
    //             },
    //             dataType: "json"
    //         });

    //         if (response.success) {
    //             $.toast({
    //                 heading: 'Success',
    //                 text: `Leave request ${action === "acceptRequest" ? "accepted" : "rejected"} successfully!`,
    //                 position: 'top-center',
    //                 stack: false,
    //                 icon: 'success',
    //                 textAlign: 'center',
    //                 width: '300px'
    //             });
    //             renderTableFields();
    //             $("#details-pannel").addClass("translate-x-full");
    //         } else {
    //             $.toast({
    //                 heading: 'Error',
    //                 text: response.message || 'Something went wrong!',
    //                 position: 'top-center',
    //                 stack: false,
    //                 icon: 'error',
    //                 textAlign: 'center'
    //             });
    //         }
    //     } catch (error) {
    //         console.error(error);
    //         $.toast({
    //             heading: 'Error',
    //             text: 'Failed to take action on leave request.',
    //             position: 'top-center',
    //             stack: false,
    //             icon: 'error',
    //             textAlign: 'center'
    //         });
    //     }
    // });

    renderTableFields();
});