package com.example.pizzeria.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.pizzeria.model.Contacto;
import com.example.pizzeria.services.ContactoService;

@RestController
@RequestMapping("/api/contactos")
public class ContactoControllers {

    @Autowired
    private ContactoService contactoService;

    @GetMapping("/getall")
    public List<Contacto> getAllContactos() {
        return contactoService.getAllContactos();
    }

    @PostMapping("/add")
    public ResponseEntity<String> createContacto(@RequestBody Contacto contacto) {
        contactoService.saveContacto(contacto);
        return ResponseEntity.ok("Mensaje recibido correctamente ✅");
    }

    @DeleteMapping("/{id}")
    public void deleteContacto(@PathVariable Long id) {
        contactoService.deleteContacto(id);
    }

}
