package com.ostrowski.todolist.model;



import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name="task_log")


public class TaskLog {
    


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="task_id")
    private Task task;

    //task data
    @Column(length = 30)
    private String name;

    private String description;
    private Priority priority; // low, medium, high
    private CompletionStatus completionStatus; // not started, on going, finished
    private int rewardPoints;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User responsible;


    
    private LocalDateTime changedAt;

    @PrePersist
    protected void onCreate() {
        this.changedAt = LocalDateTime.now();
    }

    // getters and setters

    public Long getId() {
    return id;
}

    public Task getTask() {
        return task;
    }

    public void setTask(Task task) {
        this.task = task;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Priority getPriority() {
        return priority;
    }

    public void setPriority(Priority priority) {
        this.priority = priority;
    }

    public CompletionStatus getCompletionStatus() {
        return completionStatus;
    }

    public void setCompletionStatus(CompletionStatus completionStatus) {
        this.completionStatus = completionStatus;
    }

    public int getRewardPoints() {
        return rewardPoints;
    }

    public void setRewardPoints(int rewardPoints) {
        this.rewardPoints = rewardPoints;
    }

    public User getResponsible() {
        return responsible;
    }

    public void setResponsible(User responsible) {
        this.responsible = responsible;
    }

    public LocalDateTime getChangedAt() {
        return changedAt;
    }





}
