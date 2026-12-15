package pe.edu.uncp.backend.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import pe.edu.uncp.backend.model.Usuario;
import pe.edu.uncp.backend.repository.UsuarioRepository;
import pe.edu.uncp.backend.security.JwtService;

import java.util.Map;

@RestController
public class AuthController {

    public record AuthRequest(
            @NotBlank(message = "El usuario es obligatorio") String username,
            @NotBlank(message = "La contraseña es obligatoria")
            @Size(min = 4, message = "La contraseña debe tener al menos 4 caracteres") String password) {}

    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthController(UsuarioRepository usuarios, PasswordEncoder encoder, JwtService jwt) {
        this.usuarios = usuarios;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@Valid @RequestBody AuthRequest req) {
        if (usuarios.existsByUsername(req.username())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "El usuario ya existe"));
        }
        Usuario u = new Usuario();
        u.setUsername(req.username());
        u.setPassword(encoder.encode(req.password()));
        usuarios.save(u);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("message", "Usuario registrado"));
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@Valid @RequestBody AuthRequest req) {
        return usuarios.findByUsername(req.username())
                .filter(u -> encoder.matches(req.password(), u.getPassword()))
                .map(u -> ResponseEntity.ok(Map.of("token", jwt.generarToken(u.getUsername()),
                                                   "username", u.getUsername())))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("message", "Credenciales inválidas")));
    }
}