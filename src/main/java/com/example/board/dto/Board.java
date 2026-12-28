package com.example.board.dto;

public class Board {

    private Long boardId; //게시글번호
    private String title; // 글제목
    private String writer; //작성자
    private String content; //글내용

    //생성자
    public Board(Long boardId, String title, String writer, String content) {
        this.boardId = boardId;
        this.title = title;
        this.writer = writer;
        this.content = content;
    }

    // Getter
    public Long getBoardId() {
        return boardId;
    }

    public String getTitle() {
        return title;
    }

    public String getWriter() {
        return writer;
    }

    public String getContent() {
        return content;
    }

    //Setter  : 게시글 수정을 위해서 필요함

    public void setTitle(String title) {
        this.title = title;
    }

    public void setWriter(String writer) {
        this.writer = writer;
    }

    public void setContent(String content) {
        this.content = content;
    }


}