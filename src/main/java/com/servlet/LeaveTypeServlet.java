package com.servlet;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.dto.ResponseBO;
import com.google.gson.Gson;
import com.model.LeaveType;
import com.service.LeaveTypeService;
import com.service.LeaveTypeServiceImpl;
import com.util.JsonUtil;


public class LeaveTypeServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
	LeaveTypeService leaveTypeService = new LeaveTypeServiceImpl();
    
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		ResponseBO<?> res = leaveTypeService.getAllLeaveTypes();
		
		JsonUtil.sendJson(response, res);
//		response.setContentType("application/json");
//		response.setCharacterEncoding("UTF-8");
//		Gson gson = new Gson();
//		String json = gson.toJson(res);
//		PrintWriter out = response.getWriter(); 
//		out.println(json);
	}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		doGet(request, response);
	}

}
