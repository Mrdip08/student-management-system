package com.std_details.vol_1.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.std_details.vol_1.Repositary.Repo;
import com.std_details.vol_1.StudentDetails.StdInfo;

@Service
public class StdService {

@Autowired
private Repo rep;

public List<StdInfo> getDetails() {
     return rep.findAll();
}

public void setStdList(StdInfo data) {
    rep.save(data);
}

public void updateStdList(StdInfo id) {
    rep.save(id);
}

public void deleteStddata(int id) {
    rep.deleteById(id);
}



}
