const User = require('../user/user');

describe("Prueba de la clase User", () => {
    test("crear usuario correctamente", () => {
        const user = new User(1, "karla", "karla@hotmail.com");
        
        expect(user.id).toBe(1);
        expect(user.name).toBe("karla");
        expect(user.email).toBe("karla@hotmail.com");
    });
});
