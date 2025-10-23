package com.servlet;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Date;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.dto.ResponseBO;
import com.google.gson.Gson;
import com.model.LeaveRequest;
import com.service.EmployeeService;
import com.service.EmployeeServiceImpl;
import com.util.JsonUtil;


public class EmployeeServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
   EmployeeService employeeService = new EmployeeServiceImpl();
   
   
   @Override
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		String action = request.getParameter("action");
		
		if(action.equalsIgnoreCase("addLeaveRequest")) {
			LeaveRequest req = new LeaveRequest();
			req.setLeave_type_id(Integer.parseInt(request.getParameter("leave_type_id")));
			req.setStart_date(Date.valueOf(request.getParameter("start_date")));
			req.setEnd_date(Date.valueOf(request.getParameter("end_date")));
			req.setEmp_id(Integer.parseInt(request.getParameter("emp_id")));
			String reason = request.getParameter("reason");
			if(reason == null || reason.trim().isEmpty()) {
				reason = null;
			}
			req.setReason(reason);

			ResponseBO<?> res = employeeService.addLeaveRequest(req);
			
			JsonUtil.sendJson(response, res);
//			response.setContentType("application/json");
//			response.setCharacterEncoding("UTF-8");
//			Gson gson = new Gson();
//			String json = gson.toJson(res);
//			PrintWriter out = response.getWriter(); 
//			out.println(json);
			
		}
	}
	
	
	@Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		String action = request.getParameter("action");
		ResponseBO<?> res = null;
		
		switch(action) {
		case "getEmployeeLeaveRequests" :
			int emp_id = Integer.parseInt(request.getParameter("emp_id"));

			res = employeeService.getAllLeavesByEmpId(emp_id);
			break;
			
		}
		
		JsonUtil.sendJson(response, res);
	}

	
}
