package com.dto;

import java.sql.Date;

public class AllUserDTO {

	private int id;
	private String name;
	private String email;
	private String phone;
	private  Date dob;
	private String gender;
	private String address;
	private String city;
	private String country;
	private String role;
    private int manager_id;
    private int department_id;
    private int balance_leave;
    private String department_name;
    private String department_code;
    
	public AllUserDTO(int id, String name, String email, String phone, Date dob, String gender, String address,
			String city, String country, String role, int manager_id, int department_id , int balance_leave) {
		super();
		this.id = id;
		this.name = name;
		this.email = email;
		this.phone = phone;
		this.dob = dob;
		this.gender = gender;
		this.address = address;
		this.city = city;
		this.country = country;
		this.role = role;
		this.manager_id = manager_id;
		this.department_id = department_id;
		this.balance_leave = balance_leave;
		
	}
	public AllUserDTO() {
		
	}
	
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getPhone() {
		return phone;
	}
	public void setPhone(String phone) {
		this.phone = phone;
	}
	public Date getDob() {
		return dob;
	}
	public void setDob(Date dob) {
		this.dob = dob;
	}
	public String getGender() {
		return gender;
	}
	public void setGender(String gender) {
		this.gender = gender;
	}
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		this.address = address;
	}
	public String getCity() {
		return city;
	}
	public void setCity(String city) {
		this.city = city;
	}
	public String getCountry() {
		return country;
	}
	public void setCountry(String country) {
		this.country = country;
	}
	public String getRole() {
		return role;
	}
	public void setRole(String role) {
		this.role = role;
	}
	public int getManager_id() {
		return manager_id;
	}
	public void setManager_id(int manager_id) {
		this.manager_id = manager_id;
	}
	public int getDepartment_id() {
		return department_id;
	}
	public void setDepartment_id(int department_id) {
		this.department_id = department_id;
	}
	
	public int getBalance_leave() {
		return balance_leave;
	}
	public void setBalance_leave(int balance_leave) {
		this.balance_leave = balance_leave;
	}
	
	public String getDepartment_name() {
		return department_name;
	}
	public void setDepartment_name(String department_name) {
		this.department_name = department_name;
	}
	public String getDepartment_code() {
		return department_code;
	}
	public void setDepartment_code(String department_code) {
		this.department_code = department_code;
	}
	@Override
	public String toString() {
		return "Employee [id=" + id + ", name=" + name + ", email=" + email + ", phone=" + phone + ", dob=" + dob
				+ ", gender=" + gender + ", address=" + address + ", city=" + city + ", country=" + country + ", role="
				+ role + ", manager_id=" + manager_id + ", department_id=" + department_id + "]";
	}
	
    
    
}
