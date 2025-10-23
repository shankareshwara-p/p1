package com.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import com.model.LeaveType;
import com.util.DatabaseConnection;

public class LeaveTypeDAOImpl implements LeaveTypeDAO{

	public List<LeaveType> getAllLeaveTypes() throws SQLException {
		
		Connection conn = null;
		PreparedStatement st = null;
		ResultSet rs = null;
		List<LeaveType> leaveTypes= new ArrayList<>();
		
		try {
			
			conn = DatabaseConnection.getConnection();
			String query = "select id , name , description from [O_LMS].[M_S_leave_type]";
			st = conn.prepareStatement(query);
			rs = st.executeQuery();
			
			while(rs.next()) {
				LeaveType leavetype = new LeaveType(rs.getInt("id") , rs.getString("name") , rs.getString("description"));
				leaveTypes.add(leavetype);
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
		return leaveTypes;
	}
	
	
}
