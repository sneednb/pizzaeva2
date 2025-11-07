package com.example.pizzeria.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.pizzeria.model.SingUp;

@Repository
public interface SingUpRepository extends JpaRepository<SingUp, String> {
}
