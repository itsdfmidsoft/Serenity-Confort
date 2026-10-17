/*=========================================
  USUARIOS INICIALES DEL SISTEMA
=========================================*/

(function seedUsers() {

    const users =
        JSON.parse(localStorage.getItem("usuarios")) || [];

    const existeAdmin =
        users.some(usuario =>
            usuario.correo === "admin@serenity.com"
        );

    const existeDeveloper =
        users.some(usuario =>
            usuario.correo === "dev@serenity.com"
        );

    if (!existeAdmin) {

        users.push({
            id: crypto.randomUUID(),
            nombre: "Administrador",
            correo: "admin@serenity.com",
            password: "Admin123*",
            rol: "admin",
            activo: true,
            fechaRegistro: new Date().toISOString()
        });

    }

    if (!existeDeveloper) {

        users.push({
            id: crypto.randomUUID(),
            nombre: "Desarrollador",
            correo: "dev@serenity.com",
            password: "Developer123*",
            rol: "developer",
            activo: true,
            fechaRegistro: new Date().toISOString()
        });

    }

    localStorage.setItem(
        "usuarios",
        JSON.stringify(users)
    );

})();