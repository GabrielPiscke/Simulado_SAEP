package com.example.simulado.Service;

import com.example.simulado.DTO.AlunoDTO;
import com.example.simulado.Entity.Aluno;
import com.example.simulado.Repository.AlunoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AlunoService {

    @Autowired
    private AlunoRepository repository;

    public Aluno fromDto (AlunoDTO dto) {
        Aluno aluno = new Aluno();
        aluno.setNome(dto.getNome());
        aluno.setCpf(dto.getCpf());
        aluno.setData_nascimento(dto.getData_nascimento());

        return aluno;
    }

    public AlunoDTO toDto (Aluno aluno) {
        AlunoDTO dto = new AlunoDTO();
        dto.setNome(aluno.getNome());
        dto.setCpf(aluno.getCpf());
        dto.setData_nascimento(aluno.getData_nascimento());

        return dto;
    }

    public List<Aluno> listarTodos(){
        return repository.findAll();
    }

    public Optional<AlunoDTO> getById(long id){
    Optional<Aluno> aluno = repository.findById(id);
        if (aluno.isEmpty()){
            return Optional.empty();

        }
        return Optional.of(this.toDto(aluno.get()));
    }

    public AlunoDTO saveDto (AlunoDTO dto){
        Aluno aluno = this.fromDto(dto);
        Aluno alunoBd = repository.save(aluno);
        return this.toDto(alunoBd);

    }

    public Optional<AlunoDTO> update (long id, AlunoDTO dto){
        Optional<Aluno> aluno = repository.findById(id);
        if(aluno.isEmpty()){
            return Optional.empty();
        }
        Aluno AlunoUp = aluno.get();
        AlunoUp.setNome(dto.getNome());
        AlunoUp.setData_nascimento(dto.getData_nascimento());
        AlunoUp.setCpf(dto.getCpf());

        Aluno alunoBd = repository.save(AlunoUp);

        return Optional.of(this.toDto(alunoBd));
    }

    public boolean delete (long id){
        if(!repository.existsById(id)){
           return false;
        }
        repository.deleteById(id);
        return true;
    }
}
