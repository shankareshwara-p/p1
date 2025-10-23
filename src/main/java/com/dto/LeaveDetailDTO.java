package com.dto;

import java.util.Date;

public class LeaveDetailDTO {

    private int id;
    private String email;
    private String employeeName;
    private int employeeId;
    private int balanceLeave;
    private Date startDate;
    private Date endDate;
    private String status;
    private String leaveType;
    private String reason;
    private String departmentName;
    private int totalDays;

    
   


	public LeaveDetailDTO(int id, String email, String employeeName, int employeeId ,int balanceLeave, Date startDate, Date endDate,
			String status, String leaveType, String reason, String departmentName, int totalDays) {
		
		this.id = id;
		this.email = email;
		this.employeeName = employeeName;
		this.employeeId = employeeId;
		this.balanceLeave = balanceLeave;
		this.startDate = startDate;
		this.endDate = endDate;
		this.status = status;
		this.leaveType = leaveType;
		this.reason = reason;
		this.departmentName = departmentName;
		this.totalDays = totalDays;
	}


	public int getId() {
		return id;
	}


	public void setId(int id) {
		this.id = id;
	}


	public String getEmail() {
		return email;
	}


	public void setEmail(String email) {
		this.email = email;
	}


	public String getEmployeeName() {
		return employeeName;
	}


	public void setEmployeeName(String employeeName) {
		this.employeeName = employeeName;
	}


	public int getEmployeeId() {
		return employeeId;
	}


	public void setEmployeeId(int employeeId) {
		this.employeeId = employeeId;
	}


	public int getBalanceLeave() {
		return balanceLeave;
	}


	public void setBalanceLeave(int balanceLeave) {
		this.balanceLeave = balanceLeave;
	}


	public Date getStartDate() {
		return startDate;
	}


	public void setStartDate(Date startDate) {
		this.startDate = startDate;
	}


	public Date getEndDate() {
		return endDate;
	}


	public void setEndDate(Date endDate) {
		this.endDate = endDate;
	}


	public String getStatus() {
		return status;
	}


	public void setStatus(String status) {
		this.status = status;
	}


	public String getLeaveType() {
		return leaveType;
	}


	public void setLeaveType(String leaveType) {
		this.leaveType = leaveType;
	}


	public String getReason() {
		return reason;
	}


	public void setReason(String reason) {
		this.reason = reason;
	}


	public String getDepartmentName() {
		return departmentName;
	}


	public void setDepartmentName(String departmentName) {
		this.departmentName = departmentName;
	}


	public int getTotalDays() {
		return totalDays;
	}


	public void setTotalDays(int totalDays) {
		this.totalDays = totalDays;
	}


	@Override
	public String toString() {
		return "LeaveDetail [id=" + id + ", email=" + email + ", employeeName=" + employeeName +", employeeId=" + employeeId +", balanceLeave="
				+ balanceLeave + ", startDate=" + startDate + ", endDate=" + endDate + ", status=" + status
				+ ", leaveType=" + leaveType + ", reason=" + reason + ", departmentName=" + departmentName
				+ ", totalDays=" + totalDays + "]";
	}

    
}

