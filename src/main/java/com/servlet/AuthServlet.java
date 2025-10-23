package com.servlet;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.dto.ResponseBO;
import com.google.gson.Gson;
import com.model.User;

import com.service.AuthService;
import com.service.AuthServiceImpl;
import com.util.JsonUtil;



public class AuthServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
	AuthService authService = new AuthServiceImpl(); 
       
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
	}

	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		String email = request.getParameter("email");
		String password = request.getParameter("password");
	
		User user = authService.getUserByEmailAndPassword(email , password);
		
		ResponseBO<User> resBO;
		
		
		if(user == null) {
			 resBO = new ResponseBO(false , "user not found" , user , HttpServletResponse.SC_BAD_REQUEST);
		}
		else {
			 resBO = new ResponseBO(true , "user found" , user , HttpServletResponse.SC_OK);
		}
		
		JsonUtil.sendJson(response, resBO);
		
	}

}
