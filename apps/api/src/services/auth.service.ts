type RegisterData = {
    name: string;
    email: string;
    password: string;
  };
  
  export function registerUser(data: RegisterData) {
    return {
      message: "Registration data received",
      data,
    };
  }