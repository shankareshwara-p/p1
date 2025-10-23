package com.service;

import java.sql.SQLException;
import java.util.List;

import javax.servlet.http.HttpServletResponse;

import com.dao.DepartmentDAO;
import com.dao.DepartmentDAOImpl;
import com.dao.EmployeeDAO;
import com.dao.EmployeeDAOImpl;
import com.dao.UserDAO;
import com.dao.UserDAOImpl;
import com.dto.AllUserDTO;
import com.dto.ResponseBO;
import com.model.Department;
import com.model.Employee;
import com.model.User;

public class AdminServiceImpl implements AdminService{

//	private LeaveRequestDAO leaveRequestDAO;
	private EmployeeDAO employeeDAO;
	private DepartmentDAO departmentDAO;
	private UserDAO userDAO;
	 public AdminServiceImpl() {
//		 leaveRequestDAO = new LeaveRequestDAOImpl();
		 employeeDAO = new EmployeeDAOImpl();
		 departmentDAO = new DepartmentDAOImpl();
		 userDAO = new UserDAOImpl();
	 }
	 
	@Override
	public ResponseBO<?> getAllEmployees() {
		ResponseBO<?> res =  new ResponseBO(false , "no employees found" , null , HttpServletResponse.SC_FOUND);
		try {
			List<AllUserDTO> users = userDAO.findAll();
			
			if(!users.isEmpty()) {
				 res = new ResponseBO(true , "all employees fetched" , users , HttpServletResponse.SC_OK);	
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return res;
	}

	@Override
	public ResponseBO<?> getAllDepartments() {
		ResponseBO<?> res =  new ResponseBO(false , "no department found" , null , HttpServletResponse.SC_FOUND);
		try {
			List<Department> departments = departmentDAO.findAll();
			
			if(!departments.isEmpty()) {
				 res = new ResponseBO(true , "all department fetched" , departments , HttpServletResponse.SC_OK);	
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return res;
	}

	@Override
	public ResponseBO<?> getManagersByDept( int deptId) {
		ResponseBO<?> res =  new ResponseBO(false , "no Managers found" , null , HttpServletResponse.SC_NOT_FOUND);
		try {
			List<User> managers = userDAO.findManagerByDeptId(deptId);
			
			if(!managers.isEmpty()) {
				 res = new ResponseBO(true , "managers fetched" , managers , HttpServletResponse.SC_OK);	
			}
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return res;
	}

}
