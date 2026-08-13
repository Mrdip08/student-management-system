package com.std_details.vol_1.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.std_details.vol_1.Service.StdService;
import com.std_details.vol_1.StudentDetails.StdInfo;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/std")
public class StdController {

    @Autowired
    private StdService stc;

    @GetMapping("/Gstdlist")
    public List<StdInfo> getStdList(){
        return stc.getDetails();
    }

    @PostMapping("/Pstddata")
    public void setStdList(@RequestBody StdInfo data){
        stc.setStdList(data);
    }

    @PutMapping("/Ustddata")
    public void updateStdList(@RequestBody StdInfo id){
        stc.updateStdList(id);
    }

    @DeleteMapping("/Dstddata/{id}")
    public void deleteStddata(@PathVariable int id){
        stc.deleteStddata(id);
    }




}
