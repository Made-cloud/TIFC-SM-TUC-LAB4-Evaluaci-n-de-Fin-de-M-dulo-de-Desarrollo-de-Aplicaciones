📘 Laboratorio – Pruebas Unitarias con Jest
🚀 Lanzamiento de la Actividad

Abra el proyecto AD-20-1: Assessment-Individual según las instrucciones de la Guía de Laboratorio de Programación Local TIFC.

Examine el archivo index.html y el contenido de la carpeta js.

En VS Code:

Ejecute en el terminal integrado:

npm i jest


Esto instalará Jest.

Verifique las pruebas existentes en la carpeta js ejecutando:

npm test

📝 Tareas
🔹 Tarea 1: Pruebas para ./js/calculator/calculator.js

Implementar:

✔️ 2 pruebas unitarias para la función divide()

✔️ 2 pruebas unitarias para la función multiply()

🔹 Tarea 2: Pruebas para los módulos ./js/user/user.js y ./js/user/user-controller.js

Implementar:

✔️ 1 prueba para add() que verifique un usuario que NO está en la lista de usuarios.

✔️ 1 prueba para remove() que verifique un usuario que NO está en la lista de usuarios.

✔️ 2 pruebas unitarias para findByEmail()

✔️ 2 pruebas unitarias para findById()

🔹 Tarea 3: Desarrollo Orientado a Pruebas (TDD)

Aplicar TDD para la función divide() en ./js/calculator/calculator.js:

✏️ Escribir una prueba unitaria que verifique divide() cuando el segundo argumento sea 0.

🔧 Modificar la función divide() para que la prueba pase correctamente y maneje el caso de división por cero.

🏅 Puntuación

El instructor calificará esta evaluación al final de la sesión.