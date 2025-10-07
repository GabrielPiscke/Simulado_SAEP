package com.example.simulado.DTO;

import jakarta.persistence.Column;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlunoDTO {

    @NotBlank
    private String nome;
    @NotBlank
    private LocalDate data_nascimento;
    @NotBlank
    @Column(unique = true)
    private String cpf;
}
