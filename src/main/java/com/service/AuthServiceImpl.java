package com.service;

import java.sql.SQLException;

import com.dao.UserDAO;
import com.dao.UserDAOImpl;
import com.model.User;

public class AuthServiceImpl implements AuthService{
	
	UserDAO userDAO = new UserDAOImpl();

	public User getUserByEmailAndPassword(String email, String password) {
		
		User user = null;
		try {
			user = userDAO.findByEmailAndPassword(email , password);
		} catch (SQLException e) {
			e.printStackTrace();
		}
		return user;
	}

	

}
