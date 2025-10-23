package com.service;

import com.model.User;

public interface AuthService {

	User getUserByEmailAndPassword(String email, String password);
}
