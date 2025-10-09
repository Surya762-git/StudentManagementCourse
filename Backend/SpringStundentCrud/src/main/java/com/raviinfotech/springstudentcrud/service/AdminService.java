package com.raviinfotech.springstudentcrud.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.raviinfotech.springstudentcrud.dao.AdminDao;
import com.raviinfotech.springstudentcrud.dto.Admin;
import com.raviinfotech.springstudentcrud.util.ResponseStructure;

@Service
public class AdminService {
	
	@Autowired
	private  AdminDao dao;
	private ResponseStructure<Admin> structure =new ResponseStructure<Admin>();
	
	public ResponseEntity<ResponseStructure<Admin>> saveAdmin(Admin admin) {
		structure.setData(dao.saveAdmin(admin));
		structure.setMsg("admin data saved");
		structure.setStatusCode(HttpStatus.CREATED.value());
		return new ResponseEntity<ResponseStructure<Admin>>(structure,HttpStatus.CREATED);
	}
	
	public ResponseEntity<ResponseStructure<Admin>> login(Admin admin) {
		 Admin adm = dao.login(admin.getEmail());
		 if(adm==null) {
			 structure.setData(adm);
				structure.setMsg("invalid email");
				structure.setStatusCode(HttpStatus.NOT_FOUND.value());
				return new ResponseEntity<ResponseStructure<Admin>>(structure,HttpStatus.NOT_FOUND);
			
		 }
		 if(adm.getPassword().equals(admin.getPassword())) {
			 structure.setData(adm);
				structure.setMsg("login sucessfull");
				structure.setStatusCode(HttpStatus.ACCEPTED.value());
				return new ResponseEntity<ResponseStructure<Admin>>(structure,HttpStatus.ACCEPTED);
			
		 }
		 else {
//			 structure.setData(null);
				structure.setMsg("invalid password");
				structure.setStatusCode(HttpStatus.NOT_ACCEPTABLE.value());
				return new ResponseEntity<ResponseStructure<Admin>>(structure,HttpStatus.NOT_ACCEPTABLE);
			
		 }
	}

}
