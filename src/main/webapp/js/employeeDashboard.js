
$(document).ready(function() {
    
    
    $('#mycalendar').fullCalendar({
        header: {
            left: 'prev,next today',
            center: 'title',
            right: 'month,agendaWeek,listWeek'
        },
        defaultDate: moment().format("YYYY-MM-DD"),
        eventLimit: true,
        events: fetchLeaves, 
        eventRender: function(event, element) {
            
            if (event.status === 'Pending') {
                element.css('background-color', 'orange');
                element.css('color', 'black');
            } else if (event.status === 'Approved') {
                element.css('background-color', 'green');
                element.css('color', 'black');
            } else if (event.status === 'Rejected') {
                element.css('background-color', 'red');
                element.css('color', 'black');
            }
        }
    });

    
    function fetchLeaves(start, end, timezone, callback) {
        var params = {
            pending: $('#pending').is(':checked'),
            accepted: $('#accepted').is(':checked'),
            rejected: $('#rejected').is(':checked')
        };
        console.log(params);
        const user = JSON.parse(sessionStorage.getItem("user"));
        $.ajax({
            url: '/LeaveManagementSystem/EmployeeServlet', 
            type: 'GET',
            data: params,
            dataType: 'json',
            data: {
                    emp_id: user.id,
                    action: "getEmployeeLeaveRequests"
                },
            success: function(response) {
                console.log(response);
                var events = response.data.map(function(leave) {
                    return {
                        id: leave.id,
                        title: leave.leave_name,
                        start: leave.start_date,
                        end: leave.end_date ,
                        status: leave.status,
                        totalDays: leave.totalDays
                    };
                });
                callback(events);
            },
            error: function() {
                alert('Failed to fetch leave events.');
            }
        });
    }

    
    $('.filterStatus').change(function() {
        $('#mycalendar').fullCalendar('refetchEvents'); 
    });

});
