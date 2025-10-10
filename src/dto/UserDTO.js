class UserDTO {
  constructor(userModel) {
    this.first_name = userModel.first_name;
    this.last_name  = userModel.last_name;
    this.email      = userModel.email;
    this.age        = userModel.age;
    this.role       = userModel.role;
    this.cart       = userModel.cart;
  }
}

module.exports = UserDTO;
