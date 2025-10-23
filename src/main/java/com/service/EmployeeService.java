package com.service;

import com.dto.ResponseBO;
import com.model.LeaveRequest;

public interface EmployeeService {

	ResponseBO<?> addLeaveRequest(LeaveRequest req);

	ResponseBO<?> getAllLeavesByEmpId(int emp_id);

	

}
