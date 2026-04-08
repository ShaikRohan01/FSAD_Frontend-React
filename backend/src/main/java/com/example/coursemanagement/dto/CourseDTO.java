package com.example.coursemanagement.dto;

import lombok.Data;

@Data
public class CourseDTO {
    private Long id;
    private String title;
    private String description;
    private Long instructorId;
    private String instructorName;
    private String category;
    private String level;
    private Integer duration;
    private String thumbnail;
    private Integer enrolledStudents;
}