package com.example.pizzeria.controllers;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.pizzeria.model.SingUp;
import com.example.pizzeria.services.SingUpService;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/api/crear-cuenta")
public class SingUpController {
    
    @Autowired
    private SingUpService singUpService;

    @PostMapping
    public ResponseEntity<String> createAccount(@RequestBody SingUp cuenta) {
        singUpService.saveCuenta(cuenta);
        return ResponseEntity.ok("Cuenta creada correctamente ");
    }

}
