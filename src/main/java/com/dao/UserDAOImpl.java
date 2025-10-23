package com.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import com.dto.AllUserDTO;
import com.model.Employee;
import com.model.User;
import com.util.DatabaseConnection;

public class UserDAOImpl implements UserDAO{

	public  User findByEmailAndPassword(String email, String password) throws SQLException {
		
		Connection conn = null;
		PreparedStatement st = null;
		ResultSet rs = null;
		User user = null;
		
		try {
			
			conn = DatabaseConnection.getConnection();
			String query = "SELECT id , name , email , phone , dob , gender , address , city , country , role FROM [O_LMS].[M_D_users] WHERE email = ? AND password = ?";
			st = conn.prepareStatement(query);
			st.setString(1, email);
			st.setString(2 , password);
			rs = st.executeQuery();
			
			if(rs.next()) {
				user = new User(rs.getInt("id") , rs.getString("name") , rs.getString("email"), rs.getString("phone") , rs.getDate("dob"),
						rs.getString("gender"), rs.getString("address"), rs.getString("city"), rs.getString("country"), rs.getString("role"));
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
		
		return user;
	}

	@Override
	public List<User> findManagerByDeptId(int deptId) throws SQLException {
		Connection conn = null;
		PreparedStatement st = null;
		ResultSet rs = null;
		List<User> managers = new ArrayList<>();
		
		try {
			
			conn = DatabaseConnection.getConnection();
			String query = "SELECT U.id , U.name , U.email FROM [O_LMS].[M_D_users] U WITH (NOLOCK)\r\n"
					+ "join [O_LMS].[M_S_manager] M\r\n"
					+ "on U.id = M.user_id\r\n"
					+ "WHERE U.role = 'MANAGER' AND M.department_id = ? ";
			st = conn.prepareStatement(query);
			st.setInt(1, deptId);
			rs = st.executeQuery();
			
			while(rs.next()) {
				User user = new User();
				user.setId(rs.getInt("id"));
				user.setName(rs.getString("name"));
				user.setEmail(rs.getString("email"));
				managers.add(user);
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
		
		return managers;
	}

	
	@Override
	public List<AllUserDTO> findAll() throws SQLException{
		Connection conn = null;
		PreparedStatement st = null;
		ResultSet rs = null;
		List<AllUserDTO> users =new ArrayList<>();
		
		try {
			
			conn = DatabaseConnection.getConnection();
			String query = "SELECT u.id , u.name , u.email , u.phone , u.dob , u.gender , u.address , u.city , u.country , e.balance_leave , d.name as department_name, d.code , u.role FROM [O_LMS].[M_D_users] U WITH (NOLOCK)\r\n"
					+ "FULL join [O_LMS].[M_S_employee] E WITH (NOLOCK)\r\n"
					+ "on E.user_id = U.id \r\n"
					+ "FULL join [O_LMS].[M_S_manager] M WITH (NOLOCK)\r\n"
					+ "on M.user_id = U.id \r\n"
					+ "join [O_LMS].[M_S_department] D WITH (NOLOCK)\r\n"
					+ "on  D.id = E.department_id OR D.id = M.department_id\r\n"
					+ "WHERE U.is_deleted = 0 ";
			st = conn.prepareStatement(query);
			rs = st.executeQuery();
			
			while(rs.next()) {
				AllUserDTO user = new AllUserDTO();
				user.setId(rs.getInt("id"));
				user.setName(rs.getString("name"));
				user.setEmail(rs.getString("email"));
				user.setPhone(rs.getString("phone"));
				user.setDob(rs.getDate("dob"));
				user.setAddress(rs.getString("address"));
				user.setCity(rs.getString("city"));
				user.setCountry(rs.getString("country"));
				user.setBalance_leave(rs.getInt("balance_leave"));
				user.setDepartment_name(rs.getString("department_name"));
				user.setDepartment_code(rs.getString("code"));
				user.setRole(rs.getString("role"));
				users.add(user);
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

		return users;
	}
}
