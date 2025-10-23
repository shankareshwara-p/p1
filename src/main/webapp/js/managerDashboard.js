$(document).ready(function() {

    // Initialize FullCalendar
    $('#managerCalendar').fullCalendar({
        header: {
            left: 'prev,next today',
            center: 'title',
            right: 'month,agendaWeek,listWeek'
        },
        defaultDate: moment().format("YYYY-MM-DD"),
        eventLimit: true,
        events: fetchManagerLeaves,
        eventRender: function(event, element) {
            if (event.status === 'Pending') {
                element.css('background-color', 'orange');
            } else if (event.status === 'Approved') {
                element.css('background-color', 'green');
            } else if (event.status === 'Rejected') {
                element.css('background-color', 'red');
            }

            element.attr('title', 'Employee: ' + event.employeeEmail);
        }
    });

    // Fetch stats and events
    function fetchManagerLeaves(start, end, timezone, callback) {

        const user = JSON.parse(sessionStorage.getItem("user"));

        $.ajax({
            url: 'http://localhost:8080/LeaveManagementSystem/ManagerServlet', 
            type: 'GET',
            dataType: 'json',
            data : {
                action: 'fetchEmpLeavesByManager',
                manager_id: user.id
                
            },
            success: function(response) {
                // response example:
                // { stats: { employees:5, total:10, pending:3, accepted:4, rejected:3 }, leaves: [...] }
                console.log(response);
                const total = response.data.length;
                const pending = response.data.filter(leave => leave.status === 'Pending').length;
                const accepted = response.data.filter(leave => leave.status === 'Approved').length;
                const rejected = response.data.filter(leave => leave.status === 'Rejected').length;

                // Update stats
                // $('#employeeCount').text(response.stats.employees);
                $('#totalRequests').text(total);
                $('#pendingRequests').text(pending);
                $('#acceptedRequests').text(accepted);
                $('#rejectedRequests').text(rejected);

                // Filter leaves based on checkbox
                var filters = {
                    pending: $('#pending').is(':checked'),
                    accepted: $('#approved').is(':checked'),
                    rejected: $('#rejected').is(':checked')
                };

                var events = response.data.filter(function(leave) {
                    if (!filters.pending && !filters.accepted && !filters.rejected) return true; 
                    return (filters.pending && leave.status === 'Pending') ||
                           (filters.accepted && leave.status === 'Approved') ||
                           (filters.rejected && leave.status === 'Rejected');
                }).map(function(leave) {
                    console.log("leave", leave);
                    return {
                        id: leave.id,
                        title: leave.email + " - " + leave.status,
                        start: leave.startDate,
                        end: leave.endDate,
                        status: leave.status,
                        employeeEmail: leave.email
                    };
                });

                callback(events);
            },
            error: function() {
                alert('Failed to fetch manager leave events.');
            }
        });
    }

   
    $('.filterStatus').change(function() {
        $('#managerCalendar').fullCalendar('refetchEvents');
    });

});