
package com.example.board.controller;

import java.util.List;

import com.example.board.dto.Board;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {


    //게시글 목록페이지
    @GetMapping("/")
    public String home(Model model) {
        //List는 여러개의 데이터를 순서대로 저장
        List<Board> boards = List.of(
                new Board(1L, "첫번째게시글", "작성자1", "첫번째 내용"),
                new Board(2L, "두번째게시글", "작성자2", "두번째 내용"),
                new Board(3L, "세번째게시글", "작성자3", "세번째 내용")
        );
        //html이 사용할 수 있도록 전달
        model.addAttribute("boards", boards);
        return "board";
    }
    //게시글 상세 페이지
    @GetMapping("/board/detail")
    public String detail(Long id, Model model) {
        System.out.println("전달받은 게ㅐ시물번호: " + id);
        return  "detail";
    }
}
