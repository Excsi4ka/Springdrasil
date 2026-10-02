package dev.excsi.springdrasil.controller.admin

import org.springframework.stereotype.Controller
import org.springframework.web.bind.annotation.GetMapping

@Controller
class AdminViewController {

    @GetMapping("admin", "admin/login", "admin/dashboard/**")
    fun adminHtml(): String {
        return "forward:/index.html"
    }
}