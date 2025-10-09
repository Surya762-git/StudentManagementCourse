package com.raviinfotech.springstudentcrud.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.raviinfotech.springstudentcrud.dto.Admin;
import com.raviinfotech.springstudentcrud.service.AdminService;
import com.raviinfotech.springstudentcrud.util.ResponseStructure;

@RestController
@CrossOrigin
public class AdminController {
	
	@Autowired
	private AdminService service;
	
	@PostMapping("/saveadmin")
	public ResponseEntity<ResponseStructure<Admin>> saveAdmin(@RequestBody Admin admin) {
		return service.saveAdmin(admin);
		
	}
	
	@PostMapping("/login")
	public ResponseEntity<ResponseStructure<Admin>> login(@RequestBody Admin admin) {
		return service.login(admin);
	}
	
	

}
