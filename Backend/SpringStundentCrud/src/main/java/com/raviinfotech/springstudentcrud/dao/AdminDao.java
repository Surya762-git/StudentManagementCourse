package com.raviinfotech.springstudentcrud.dao;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.raviinfotech.springstudentcrud.dto.Admin;
import com.raviinfotech.springstudentcrud.repository.AdminRepository;

@Repository
public class AdminDao {
	
	@Autowired
	private AdminRepository repo;

	
	
	public Admin saveAdmin(Admin admin) {
		
		return repo.save(admin);
	}
	
	public Admin login(String email) {
		return repo.login(email);
	}
	
	
	

}
