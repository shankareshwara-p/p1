package com.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DatabaseConnection {

	private static final  String  URL = "jdbc:sqlserver:// 192.168.3.125 : 1433;database= SQLTraining";
	private static final  String  USERNAME = "DzTrainee";
	private static final  String  PASSWORD = "Sql!2025";
	public static final String SHEMA = "[O_LMS]";
	public static final String STUDENT_TABLE = "[student]";
	public static Connection getConnection() throws SQLException {
		try {
			Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
		} catch (ClassNotFoundException e) {
			e.printStackTrace();
		}
		return DriverManager.getConnection(URL, USERNAME, PASSWORD);
	}
}
