const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

  // --- Tarea: findByEmail() ---
    test("findByEmail() encuentra un usuario por email", () => {
        const user = new User(1, "Karla", "karla@hotmail.com");
        userController.add(user);

        const foundUser = userController.findByEmail("karla@hotmail.com");

        expect(foundUser).toEqual(user);
    });

    test("findByEmail() devuelve null si el usuario no existe", () => {
        const foundUser = userController.findByEmail("noexiste@mail.com");

        expect(foundUser).toBeNull();
    });

    // --- Tarea: findById() ---
    test("findById() encuentra un usuario por id", () => {
        const user = new User(1, "Karla", "karla@hotmail.com");
        userController.add(user);

        const foundUser = userController.findById(1);

        expect(foundUser).toEqual(user);
    });

    test("findById() devuelve null si el id no existe", () => {
        const foundUser = userController.findById(999);

        expect(foundUser).toBeNull();
    });

