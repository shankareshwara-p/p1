package com.service;

import java.sql.SQLException;
import java.util.List;

import javax.servlet.http.HttpServletResponse;

import com.dao.LeaveTypeDAO;
import com.dao.LeaveTypeDAOImpl;
import com.dto.ResponseBO;
import com.model.LeaveType;

public class LeaveTypeServiceImpl implements LeaveTypeService{
	 LeaveTypeDAO leaveTypeDAO = new LeaveTypeDAOImpl();
	public  ResponseBO<?> getAllLeaveTypes() {
		ResponseBO<?> res =  new ResponseBO(false , "no leaves types there" , null , HttpServletResponse.SC_NOT_FOUND);
		try {
			List<LeaveType> leaveTypes = leaveTypeDAO.getAllLeaveTypes();
			
			if(!leaveTypes.isEmpty()) {
				 res = new ResponseBO(true , "leave types fetched" , leaveTypes ,HttpServletResponse.SC_OK);	
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return res;
	}

	
}
