package com.example.pizzeria.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.pizzeria.model.Contacto;

@Repository
public interface ContactoRepository extends JpaRepository<Contacto, Long> {

}
