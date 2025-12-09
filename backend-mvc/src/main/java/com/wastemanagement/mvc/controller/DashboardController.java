package com.wastemanagement.mvc.controller;

import com.wastemanagement.mvc.service.DustbinService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@RequiredArgsConstructor
public class DashboardController {

    private final DustbinService dustbinService;

    @GetMapping({"/", "/dashboard"})
    public String dashboard(Model model) {
        model.addAttribute("dustbins", dustbinService.findAll());
        return "dashboard";
    }
}

