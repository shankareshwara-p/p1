package com.dto;

public class ResponseBO<T> {

	private boolean success;
	private String message;
	private T data;
	private int status;
	
	public ResponseBO(boolean success, String message, T data , int status) {
		super();
		this.success = success;
		this.message = message;
		this.data = data;
		this.status = status;
	}
	public boolean isSuccess() {
		return success;
	}
	public void setSuccess(boolean success) {
		this.success = success;
	}
	
	public String getMessage() {
		return message;
	}
	public void setMessage(String message) {
		this.message = message;
	}
	public T getData() {
		return data;
	}
	public void setData(T data) {
		this.data = data;
	}
	public int getStatus() {
		return status;
	}
	public void setStatus(int status) {
		this.status = status;
	}
	@Override
	public String toString() {
		return "ResponseBO [success=" + success + ", message=" + message + ", data=" + data + "]";
	}
	
	
	
}
