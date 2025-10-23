package com.dao;

import java.sql.SQLException;
import java.util.List;

import com.model.Department;

public interface DepartmentDAO {

	List<Department> findAll() throws SQLException;

}
