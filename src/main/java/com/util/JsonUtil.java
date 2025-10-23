package com.util;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.dto.ResponseBO;
import com.google.gson.Gson;

public class JsonUtil {

	public static String readJsonBody(HttpServletRequest request){
		StringBuilder jsonBuilder = new StringBuilder();
		String line;
		try {
			BufferedReader reader = request.getReader();
			while((line=reader.readLine())!=null)
			{
				jsonBuilder.append(line);
			}
		}catch(Exception e)
		{
			System.out.println("Exception occured");
		}
		return jsonBuilder.toString();
	}
	
	public static void sendJson(HttpServletResponse response, ResponseBO<?> res) throws IOException{
		
		response.setContentType("application/json");
		response.setCharacterEncoding("UTF-8");
		Gson gson = new Gson();
		String json = gson.toJson(res);
		PrintWriter out = response.getWriter(); 
		out.println(json);

	}
 
}
