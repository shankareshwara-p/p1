package com.dao;

import java.sql.SQLException;
import java.util.List;

import com.dto.LeaveDetailDTO;
import com.model.Employee;
import com.model.LeaveRequest;

public interface LeaveRequestDAO {
	int addLeaveRequest(LeaveRequest req) throws SQLException;

	List<LeaveDetailDTO> getLeaveRequestByManagerID(int manager_id) throws SQLException;

	List<LeaveRequest> getLeaveRequestByEmpID(int emp_id)throws SQLException;

	boolean updateStatus(int leaveId, String status, String description, int managerId);

	
}
