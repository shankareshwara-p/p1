package com.service;

import com.dto.ResponseBO;

public interface AdminService {

	ResponseBO<?> getAllEmployees();

	ResponseBO<?> getAllDepartments();

	ResponseBO<?> getManagersByDept(int deptId);

}
