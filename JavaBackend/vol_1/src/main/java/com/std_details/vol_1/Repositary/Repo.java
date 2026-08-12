package com.std_details.vol_1.Repositary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.std_details.vol_1.StudentDetails.StdInfo;

@Repository
public interface Repo extends JpaRepository<StdInfo, Integer> {

}
