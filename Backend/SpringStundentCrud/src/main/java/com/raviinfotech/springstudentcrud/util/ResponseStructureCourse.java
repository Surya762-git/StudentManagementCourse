package com.raviinfotech.springstudentcrud.util;

import java.time.LocalDateTime;
import java.util.List;

import lombok.Data;
@Data
public class ResponseStructureCourse <T> {
	
	private String msg;
	private int statusCode;
	private List<T> data;
	private LocalDateTime dateTime = LocalDateTime.now();
	public String getMsg() {
		return msg;
	}
	public void setMsg(String msg) {
		this.msg = msg;
	}
	public int getStatusCode() {
		return statusCode;
	}
	public void setStatusCode(int statusCode) {
		this.statusCode = statusCode;
	}
	public List<T> getData() {
		return data;
	}
	public void setData(List<T> data) {
		this.data = data;
	}
	public LocalDateTime getDateTime() {
		return dateTime;
	}
	public void setDateTime(LocalDateTime dateTime) {
		this.dateTime = dateTime;
	}

	
}
