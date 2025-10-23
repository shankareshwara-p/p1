package com.servlet;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.dto.ResponseBO;
import com.google.gson.Gson;
import com.service.AdminService;
import com.service.AdminServiceImpl;
import com.util.JsonUtil;

public class AdminServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
	AdminService adminService;
    Gson gson;
    @Override
    public void init() {
        adminService = new AdminServiceImpl();
        gson = new Gson();
    }
    
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		String action = request.getParameter("action");
		ResponseBO<?> res = null;
		
		switch(action) {
		case "getMyEmployees":
			res = adminService.getAllEmployees();
			break;
		case "getDepartments":
			System.out.println("hello");
			res = adminService.getAllDepartments();
			break;
		case "getManagersByDept":
			int deptId = Integer.parseInt(request.getParameter("deptId"));
			res = adminService.getManagersByDept(deptId);
			System.out.println(res);
			break;
			
		}
		
		JsonUtil.sendJson(response, res);
	}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		doGet(request, response);
	}

}
