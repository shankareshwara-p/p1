package com.dao;

import java.sql.SQLException;
import java.util.List;

import com.dto.AllUserDTO;
import com.model.User;

public interface UserDAO {

	User findByEmailAndPassword(String email, String password) throws SQLException;

	List<User> findManagerByDeptId(int deptId) throws SQLException;

	List<AllUserDTO> findAll() throws SQLException;
}
