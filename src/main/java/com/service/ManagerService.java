package com.service;

import com.dto.ResponseBO;

public interface ManagerService {

	ResponseBO<?> getAllLeavesByManagerId(int manager_id);

	ResponseBO<?> getAllEmployeesByManagerId(int manager_id);

	ResponseBO<?> updateLeaveStatus(int leaveId, String status, String employeeEmail, String description, int managerId);

	
	
}
