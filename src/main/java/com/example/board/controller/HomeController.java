package com.example.board.controller;

import java.util.List;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home(Model model) { //home이라는 메서드 실행

       List<String> titles = List.of(
               "첫번째",
               "두번째",
               "새번째"
                );
       List<String> writers = List.of(
               "작성자1",
               "작성자2",
               "작성자3"
       );
       model.addAttribute("titles",titles);
       model.addAttribute("writers",writers);
        return "board";
        //템플릿 폴더안에 있는 board.html을 찾아서 보여줌
    }
}