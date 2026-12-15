package pe.edu.uncp.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.uncp.backend.model.Estudiante;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {
    boolean existsByCodigo(String codigo);
    boolean existsByDni(String dni);
    boolean existsByCodigoAndIdNot(String codigo, Long id);
    boolean existsByDniAndIdNot(String dni, Long id);
}