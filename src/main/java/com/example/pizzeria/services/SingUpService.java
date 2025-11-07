package com.example.pizzeria.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.pizzeria.model.SingUp;
import com.example.pizzeria.repositories.SingUpRepository;

@Service
public class SingUpService {

    @Autowired
    private SingUpRepository singUpRepository;

    public List<SingUp> getAllCuentas() {
        return singUpRepository.findAll();
    }
    
    public SingUp saveCuenta(SingUp cuenta) {
        return singUpRepository.save(cuenta);
    }

    public void deleteCuenta(String email) {
        singUpRepository.deleteById(email);
    }

}


