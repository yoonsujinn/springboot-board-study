
package com.example.board.controller;

import java.util.List;

import com.example.board.dto.Board;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller

public class HomeController {


    private final List<Board> boards = List.of(
            new Board(1L, "첫번째게시글", "작성자1", "첫번째 내용"),
            new Board(2L, "두번째게시글", "작성자2", "두번째 내용"),
            new Board(3L, "세번째게시글", "작성자3", "세번째 내용")
    );

    //게시글 목록페이지
    @GetMapping("/")
    public String home(Model model) {
        //html이 사용할 수 있도록 전달
        model.addAttribute("boards", boards);
        return "board";
    }

    //게시글 상세 페이지
    @GetMapping("/board/detail")
    public String detail(@RequestParam Long id, Model model) {
        Board board = boards.stream()
                .filter(b -> b.getBoardId().equals(id))
                .findFirst()
                .orElse(null);
        model.addAttribute("board", board);
        return "detail";
    }

    //글쓰기 페이지 열기
    @GetMapping("/board/write")
    public String writeForm() {
        return "write";
    }

    //글 등록하기
    @PostMapping("/board/write")
    public String write(
            @RequestParam("title") String title,
            @RequestParam("writer") String writer,
            @RequestParam("content") String content) {

        System.out.println("제목" + title);
        System.out.println("작성자" + writer);
        System.out.println("내용" + content);
        return "write";

    }

}
