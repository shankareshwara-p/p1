package com.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import com.model.Employee;
import com.util.DatabaseConnection;

public class EmployeeDAOImpl implements EmployeeDAO{

public  List<Employee> findByManagerId(int manager_id) throws SQLException {
		
		Connection conn = null;
		PreparedStatement st = null;
		ResultSet rs = null;
		List<Employee> employees =new ArrayList<>();
		
		try {
			
			conn = DatabaseConnection.getConnection();
			String query = "SELECT u.id , u.name , u.email , u.phone , u.dob , u.gender , u.address , u.city , u.country , e.balance_leave , d.name as department_name, d.code FROM [O_LMS].[M_S_employee] e "
					+ "join [O_LMS].[M_D_users] u "
					+ "on e.user_id = u.id "
					+ "join [O_LMS].[M_S_department] d "
					+ "on  d.id = e.department_id "
					+ "WHERE e.manager_id = ? AND u.is_deleted = 0 ";
			st = conn.prepareStatement(query);
			st.setInt(1, manager_id);	
			rs = st.executeQuery();
			
			while(rs.next()) {
				Employee employee = new Employee();
				employee.setId(rs.getInt("id"));
				employee.setName(rs.getString("name"));
				employee.setEmail(rs.getString("email"));
				employee.setPhone(rs.getString("phone"));
				employee.setDob(rs.getDate("dob"));
				employee.setAddress(rs.getString("address"));
				employee.setCity(rs.getString("city"));
				employee.setCountry(rs.getString("country"));
				employee.setBalance_leave(rs.getInt("balance_leave"));
				employee.setDepartment_name(rs.getString("department_name"));
				employee.setDepartment_code(rs.getString("code"));
				
				employees.add(employee);
			}
			
		}
		catch(SQLException e) {
			e.printStackTrace();
		}
		finally {
			conn.close();
			st.close();
			rs.close();
		}
	
		return employees;
	}

@Override
public List<Employee> findAll() throws SQLException{
	Connection conn = null;
	PreparedStatement st = null;
	ResultSet rs = null;
	List<Employee> employees =new ArrayList<>();
	
	try {
		
		conn = DatabaseConnection.getConnection();
		String query = "SELECT u.id , u.name , u.email , u.phone , u.dob , u.gender , u.address , u.city , u.country , e.balance_leave , d.name as department_name, d.code FROM [O_LMS].[M_S_employee] e "
				+ "join [O_LMS].[M_D_users] u "
				+ "on e.user_id = u.id "
				+ "join [O_LMS].[M_S_department] d "
				+ "on  d.id = e.department_id "
				+ "WHERE u.is_deleted = 0 ";
		st = conn.prepareStatement(query);
		rs = st.executeQuery();
		
		while(rs.next()) {
			Employee employee = new Employee();
			employee.setId(rs.getInt("id"));
			employee.setName(rs.getString("name"));
			employee.setEmail(rs.getString("email"));
			employee.setPhone(rs.getString("phone"));
			employee.setDob(rs.getDate("dob"));
			employee.setAddress(rs.getString("address"));
			employee.setCity(rs.getString("city"));
			employee.setCountry(rs.getString("country"));
			employee.setBalance_leave(rs.getInt("balance_leave"));
			employee.setDepartment_name(rs.getString("department_name"));
			employee.setDepartment_code(rs.getString("code"));
			
			employees.add(employee);
		}
		
	}
	catch(SQLException e) {
		e.printStackTrace();
	}
	finally {
		conn.close();
		st.close();
		rs.close();
	}

	return employees;
}
}
