package com.example.simulado.Controller;

import com.example.simulado.DTO.AlunoDTO;
import com.example.simulado.Entity.Aluno;
import com.example.simulado.Service.AlunoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/alunos")
public class AlunoController {

    @Autowired
    private AlunoService service;

    @PostMapping
    public ResponseEntity<AlunoDTO> create (@RequestBody AlunoDTO alunoDTO){
        AlunoDTO aluno = service.saveDto(alunoDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(aluno);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AlunoDTO> getById (@PathVariable Long id){
        Optional<AlunoDTO> aluno = service.getById(id);
        
        if(aluno.isPresent()){
            return ResponseEntity.ok(aluno.get());
        }else{
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping
    public ResponseEntity<List<Aluno>> listarTodos(){
        return ResponseEntity.status(HttpStatus.OK).body(service.listarTodos());
    }

    @PutMapping("/{id}")
    public ResponseEntity<AlunoDTO> update (@PathVariable Long id, @RequestBody AlunoDTO alunoDTO){
        Optional<AlunoDTO> livrOptional = service.update(id, alunoDTO);

        if(livrOptional.isPresent()){
            return ResponseEntity.ok(livrOptional.get());
        }else{
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete (@PathVariable Long id){
        if(service.delete(id)){
            return ResponseEntity.noContent().build();
        }else{
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
}
