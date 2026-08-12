package com.std_details.vol_1.StudentDetails;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class StdInfo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private int classNo;
    private String name;
    private String phoneNo;
    private LocalDate releasDate;

    @Enumerated(EnumType.STRING)
    private Gender gender;

    public enum Gender{
        Male,
        Female,
        Other
    }

}
