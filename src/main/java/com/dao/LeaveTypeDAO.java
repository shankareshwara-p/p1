package com.dao;

import java.sql.SQLException;
import java.util.List;

import com.model.LeaveType;

public interface LeaveTypeDAO {
	List<LeaveType> getAllLeaveTypes() throws SQLException;
}
