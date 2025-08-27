package com.ostrowski.todolist.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ostrowski.todolist.model.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {
}
