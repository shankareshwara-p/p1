package com.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import com.model.Department;
import com.util.DatabaseConnection;

public class DepartmentDAOImpl implements DepartmentDAO{

	@Override
	public List<Department> findAll() throws SQLException {
		Connection conn = null;
		PreparedStatement st = null;
		ResultSet rs = null;
		List<Department> departments =new ArrayList<>();
		
		try {
			
			conn = DatabaseConnection.getConnection();
			String query = "SELECT id , name , code  FROM [O_LMS].[M_S_department] WITH (NOLOCK) \r\n"
					+ "WHERE is_deleted = 0 ";
			st = conn.prepareStatement(query);
			rs = st.executeQuery();
			
			while(rs.next()) {
				Department department = new Department();
				department.setId(rs.getInt("id"));
				department.setName(rs.getString("name"));
				department.setCode(rs.getString("code"));
				
				departments.add(department);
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

		return departments;
	}

}
