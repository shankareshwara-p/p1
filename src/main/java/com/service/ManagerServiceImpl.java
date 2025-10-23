package com.service;

import java.sql.SQLException;
import java.util.List;
import java.util.concurrent.ExecutorService;

import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletResponse;

import com.dao.EmployeeDAO;
import com.dao.EmployeeDAOImpl;
import com.dao.LeaveRequestDAO;
import com.dao.LeaveRequestDAOImpl;
import com.dto.LeaveDetailDTO;
import com.dto.ResponseBO;
import com.model.Employee;

public class ManagerServiceImpl implements ManagerService{
	
	private LeaveRequestDAO leaveRequestDAO;
	private EmployeeDAO employeeDAO;
	private EmailService emailService;
	private ExecutorService executorService;
	
	 public ManagerServiceImpl(ServletContext context) {
		 leaveRequestDAO = new LeaveRequestDAOImpl();
		 employeeDAO = new EmployeeDAOImpl();
	     emailService = new EmailServiceImpl();
	     executorService = (ExecutorService) context.getAttribute("executorService");
	 }
	
	@Override
	public ResponseBO<?> getAllLeavesByManagerId(int manager_id) {
		
		ResponseBO<?> res =  new ResponseBO(false , "no leaves Requests" , null , HttpServletResponse.SC_NOT_FOUND);
		try {
			List<LeaveDetailDTO> leaveDetails = leaveRequestDAO.getLeaveRequestByManagerID(manager_id);
		
			if(!leaveDetails.isEmpty()) {
				 res = new ResponseBO(true , "leave Requests fetched" , leaveDetails , HttpServletResponse.SC_OK);	
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return res;
	}

	@Override
	public ResponseBO<?> getAllEmployeesByManagerId(int manager_id) {
		ResponseBO<?> res =  new ResponseBO(false , "no employees found" , null , HttpServletResponse.SC_FOUND);
		try {
			List<Employee> employees = employeeDAO.findByManagerId(manager_id);
			
			if(!employees.isEmpty()) {
				 res = new ResponseBO(true , "all employees fetched" , employees , HttpServletResponse.SC_OK);	
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return res;
		
	}

	@Override
	public ResponseBO<?>updateLeaveStatus(int leaveId, String status, String employeeEmail, String description, int managerId){
		System.out.println(status);
		 boolean isUpdated = leaveRequestDAO.updateStatus(leaveId, status , description , managerId);
		 ResponseBO<?> responseBo;
	        if (isUpdated) {
	            
	            System.out.println("Leave status updated for requestId: " + leaveId);

//	            executorService.submit(() -> {
//	                try {
//	                    String subject = "Leave Request " + status;
//	                    String body = "Your leave request (ID: " + leaveId + ") has been " + status.toLowerCase() + ".";
//	                    emailService.sendEmail(employeeEmail, subject, body);
//	                } catch (Exception e) {
//	                    e.printStackTrace();
//	                }
//	            });
	            responseBo = new ResponseBO(isUpdated, ("Leave request " + status.toLowerCase() + " successfully!") , null , HttpServletResponse.SC_BAD_REQUEST );
	            
	        } else {
	        	responseBo = new ResponseBO(isUpdated, "Failed to update leave request!" , null , HttpServletResponse.SC_CREATED);
	           
	        }
	        return responseBo;
	}

	

}
