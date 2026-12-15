package pe.edu.uncp.backend.controller;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pe.edu.uncp.backend.exception.ConflictException;
import pe.edu.uncp.backend.model.Estudiante;
import pe.edu.uncp.backend.repository.EstudianteRepository;

import java.util.List;

@RestController
@RequestMapping("/students")
public class EstudianteController {

    private final EstudianteRepository repo;

    public EstudianteController(EstudianteRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Estudiante> listar() {
        return repo.findAll();
    }

    @PostMapping
    public ResponseEntity<Estudiante> registrar(@Valid @RequestBody Estudiante e) {
        if (repo.existsByCodigo(e.getCodigo())) {
            throw new ConflictException("El código ya está registrado");
        }
        if (repo.existsByDni(e.getDni())) {
            throw new ConflictException("El DNI ya está registrado");
        }
        e.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(e));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Estudiante> actualizar(@PathVariable Long id, @Valid @RequestBody Estudiante datos) {
        if (repo.existsByCodigoAndIdNot(datos.getCodigo(), id)) {
            throw new ConflictException("El código ya está registrado");
        }
        if (repo.existsByDniAndIdNot(datos.getDni(), id)) {
            throw new ConflictException("El DNI ya está registrado");
        }
        return repo.findById(id).map(e -> {
            e.setCodigo(datos.getCodigo());
            e.setDni(datos.getDni());
            e.setNombres(datos.getNombres());
            e.setApellidos(datos.getApellidos());
            e.setCorreo(datos.getCorreo());
            e.setCarrera(datos.getCarrera());
            return ResponseEntity.ok(repo.save(e));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}