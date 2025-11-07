package com.example.pizzeria.singup.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;

import com.example.pizzeria.model.SingUp;
import com.example.pizzeria.repositories.SingUpRepository;
import com.example.pizzeria.services.SingUpService;

@SpringBootTest
public class SingUpTest {
    @Autowired
    private SingUpService singUpService;

    @MockBean
    private SingUpRepository singUpRepository;

    @Test
    public void testGetAll() {
        when(singUpRepository.findAll()).thenReturn(List.of(new SingUp("ricardo@gmail.com", "ricardo", "123456", "123456789")));
        List<SingUp> singUps = singUpService.getAllCuentas();


        assertNotNull(singUps);
        assertEquals(1,singUps.size());
    }

    @Test
    public void testSave() {
        SingUp singUp = new SingUp("ricardo@gmail.com", "ricardo", "123456", "123456789");
        when(singUpRepository.save(singUp)).thenReturn(singUp);
        SingUp savedSingUp = singUpService.saveCuenta(singUp);

        assertNotNull(savedSingUp);
        assertEquals(singUp.getEmail(), savedSingUp.getEmail());
    }

} 
