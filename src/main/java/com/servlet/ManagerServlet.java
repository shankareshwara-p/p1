package com.servlet;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.dto.ResponseBO;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.service.ManagerService;
import com.service.ManagerServiceImpl;
import com.util.JsonUtil;


public class ManagerServlet extends HttpServlet {
	
       ManagerService managerService;
       Gson gson;
       @Override
       public void init() {
           managerService = new ManagerServiceImpl(getServletContext());
           gson = new Gson();
       }
  
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		String action = request.getParameter("action");
		ResponseBO<?> res = null;
		
		switch(action) {
		case "getLeaveRequests" :
			int manager_id = Integer.parseInt(request.getParameter("manager_id"));
			res = managerService.getAllLeavesByManagerId(manager_id);
			break;
		case "approveRequest":
		case "rejectRequest":
			String leaveIdStr = request.getParameter("leaveId");
			int leaveId = Integer.parseInt(leaveIdStr);
			String employeeEmail = request.getParameter("employeeEmail");
			String description = request.getParameter("description");
			int managerId = Integer.parseInt(request.getParameter("managerId"));
			System.out.println(employeeEmail);
			res = managerService.updateLeaveStatus(leaveId, action.equals("approveRequest") ? "Approved" : "Rejected" , employeeEmail , description , managerId);
			break;
			
		case "getMyEmployees":
			 manager_id = Integer.parseInt(request.getParameter("manager_id"));
			 res = managerService.getAllEmployeesByManagerId(manager_id);
			break;
		case "fetchEmpLeavesByManager":
			 manager_id = Integer.parseInt(request.getParameter("manager_id"));
			 res = managerService.getAllLeavesByManagerId(manager_id);
			break;
			
		}
		
		JsonUtil.sendJson(response, res);

	}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		doGet(request, response);
	}

	@Override
	protected void doPut(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		String jsonString = JsonUtil.readJsonBody(request);
		JsonObject jsonObject = gson.fromJson(jsonString, JsonObject.class);
		String action = jsonObject.get("action").getAsString();
		System.out.println(action);
		ResponseBO<?> res = null;
		
		switch(action) {
		case "approveRequest":
		case "rejectRequest":
			String leaveIdStr = jsonObject.get("leaveId").getAsString();
			int leaveId = Integer.parseInt(leaveIdStr);
			String employeeEmail = jsonObject.get("employeeEmail").getAsString();
			String description = jsonObject.get("description").getAsString();
			int managerId = Integer.parseInt(jsonObject.get("managerId").getAsString());
			System.out.println(employeeEmail);
			res = managerService.updateLeaveStatus(leaveId, action.equals("approveRequest") ? "Approved" : "Rejected" , employeeEmail , description , managerId);
			break;
		default:
			System.out.println("sorry not matched");
		}
		
		JsonUtil.sendJson(response, res);
	}
	
	

}
