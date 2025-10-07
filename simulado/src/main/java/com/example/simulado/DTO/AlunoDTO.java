package com.example.simulado.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlunoDTO {
    long id;
    private String nome;
    private LocalDate data_nascimento;
    private String cpf;
}
