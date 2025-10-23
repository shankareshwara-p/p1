package com.model;

public class Department {

	int id;
	String name;
	String code;
	int is_deleted;
	String createdBy;
	String updatedBy;
	public Department(int id, String name, String code, int is_deleted, String createdBy, String updatedBy) {
		super();
		this.id = id;
		this.name = name;
		this.code = code;
		this.is_deleted = is_deleted;
		this.createdBy = createdBy;
		this.updatedBy = updatedBy;
	}
	public Department() {
		// TODO Auto-generated constructor stub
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
	public String getCode() {
		return code;
	}
	public void setCode(String code) {
		this.code = code;
	}
	public int getIs_deleted() {
		return is_deleted;
	}
	public void setIs_deleted(int is_deleted) {
		this.is_deleted = is_deleted;
	}
	public String getCreatedBy() {
		return createdBy;
	}
	public void setCreatedBy(String createdBy) {
		this.createdBy = createdBy;
	}
	public String getUpdatedBy() {
		return updatedBy;
	}
	public void setUpdatedBy(String updatedBy) {
		this.updatedBy = updatedBy;
	}
	@Override
	public String toString() {
		return "Department [id=" + id + ", name=" + name + ", code=" + code + ", is_deleted=" + is_deleted
				+ ", createdBy=" + createdBy + ", updatedBy=" + updatedBy + "]";
	}
	
	
	
}
