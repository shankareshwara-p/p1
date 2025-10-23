package com.service;

import java.sql.SQLException;
import java.util.List;

import javax.servlet.http.HttpServletResponse;

import com.dao.LeaveRequestDAO;
import com.dao.LeaveRequestDAOImpl;
import com.dto.ResponseBO;
import com.model.LeaveRequest;

public class EmployeeServiceImpl implements EmployeeService{
	
	LeaveRequestDAO leaveRequestDAO = new LeaveRequestDAOImpl();
	public ResponseBO<?> addLeaveRequest(LeaveRequest req){
		
		
		ResponseBO<?> response = null;
		try {
			int count = leaveRequestDAO.addLeaveRequest(req);
			if(count > 0) {
				response = new ResponseBO(true, "added successfully", null , HttpServletResponse.SC_CREATED);
			}
			else {
				response = new ResponseBO(false , "sorry request can't add to database" ,null ,  HttpServletResponse.SC_BAD_REQUEST );
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return response;
		
	}
	
	public ResponseBO<?> getAllLeavesByEmpId(int emp_id){
		
		ResponseBO<?> res =  new ResponseBO(false , "Sorry no leave history found" , null , HttpServletResponse.SC_NOT_FOUND);
		try {
			List<LeaveRequest> leaveTypes = leaveRequestDAO.getLeaveRequestByEmpID(emp_id);
			
			if(!leaveTypes.isEmpty()) {
				 res = new ResponseBO(true , "All leave history fetched" , leaveTypes , HttpServletResponse.SC_OK);	
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return res;
	}
}
