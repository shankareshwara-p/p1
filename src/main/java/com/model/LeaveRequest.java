package com.model;

import java.sql.Date;

public class LeaveRequest {
	private int id;
	private int emp_id;
	private int leave_type_id;
	private String reason;
	private String status;
	private Date start_date;
	private Date end_date;
	private String leave_name;
	private int totalDays;
	public LeaveRequest(int id, int emp_id, int leave_type_id, String reason, String status, Date start_date,
			Date end_date) {
		
		this.id = id;
		this.emp_id = emp_id;
		this.leave_type_id = leave_type_id;
		this.reason = reason;
		this.status = status;
		this.start_date = start_date;
		this.end_date = end_date;
	}
	public LeaveRequest() {
		
	}
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public int getEmp_id() {
		return emp_id;
	}
	public void setEmp_id(int emp_id) {
		this.emp_id = emp_id;
	}
	public int getLeave_type_id() {
		return leave_type_id;
	}
	public void setLeave_type_id(int leave_type_id) {
		this.leave_type_id = leave_type_id;
	}
	public String getReason() {
		return reason;
	}
	public void setReason(String reason) {
		this.reason = reason;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public Date getStart_date() {
		return start_date;
	}
	public void setStart_date(Date start_date) {
		this.start_date = start_date;
	}
	public Date getEnd_date() {
		return end_date;
	}
	public void setEnd_date(Date end_date) {
		this.end_date = end_date;
	}
	
	public String getLeave_name() {
		return leave_name;
	}
	public void setLeave_name(String leave_name) {
		this.leave_name = leave_name;
	}
	
	public int getTotalDays() {
		return totalDays;
	}
	public void setTotalDays(int totalDays) {
		this.totalDays = totalDays;
	}
	@Override
	public String toString() {
		return "LeaveRequest [id=" + id + ", emp_id=" + emp_id + ", leave_type_id=" + leave_type_id + ", reason="
				+ reason + ", status=" + status + ", start_date=" + start_date + ", end_date=" + end_date + "]";
	}
	 
	
}
