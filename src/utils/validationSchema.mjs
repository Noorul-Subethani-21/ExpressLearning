export const createUserValidationSchema = {
  name: {
    notEmpty: {
      errorMessage: "Name is required"
    },
    isLength: {
      options: { min: 3, max: 12 },
      errorMessage: "Name must be between 3 and 12 characters"
    },
    isString:{
        errorMessage: "Name must be a string"
    }
  },

  age: {
    notEmpty: {
      errorMessage: "Age is required"
    }
  }
}
