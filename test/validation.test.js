const { userSchema } = require("../validation/userSchema");
const { taskSchema, patchTaskSchema } = require("../validation/taskSchema");

describe("user object validation tests", () => {
  it("1. doesn't permit a trivial password", () => {
    const { error } = userSchema.validate(
      { name: "Bob", email: "bob@sample.com", password: "password" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === "password"),
    ).toBeDefined();
  });

  it("2. requires that an email be specified", () => {
    const { error } = userSchema.validate(
      { name: "Bob", password: "Pa$$word20" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === "email"),
    ).toBeDefined();
  });

  it("3. does not accept invalid email", () => {
    const { error } = userSchema.validate(
      { name: "Bob", email: "bob.com", password: "Pa$$word20" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === "email"),
    ).toBeDefined();
  });

  it("4. requires a password", () => {
    const { error } = userSchema.validate(
      { name: "Bob", email: "bob@sample.com" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === "password"),
    ).toBeDefined();
  });

  it("5. requires a name", () => {
    const { error } = userSchema.validate(
      { email: "bob@sample.com", password: "Pa@@word20" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === "name"),
    ).toBeDefined();
  });

  it("6. the name must be valid", () => {
    const { error } = userSchema.validate(
      { name: "Hi", email: "bob@sample.com", password: "Pa$$word20" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === "name"),
    ).toBeDefined();
  });

  it("7. validation on valid user object, error comes back falsy", () => {
    const { error } = userSchema.validate(
      { name: "Bob", email: "bob@sample.com", password: "Pa$$word20" },
      { abortEarly: false },
    );
    expect(error).toBeFalsy();
  });
});

describe("task object validation tests", () => {
  it("8. requires a title", () => {
    const { error } = taskSchema.validate(
      { isCompleted: false, priority: "low" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === "title"),
    ).toBeDefined();
  });

  it("9. if isCompleted value is specified, it must be valid", () => {
    const { error } = taskSchema.validate(
      { title: "task", isCompleted: "yes", priority: "low" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key === "isCompleted"),
    ).toBeDefined();
  });

  it("10. isComplete defaults to false when not provided", () => {
    const { value } = taskSchema.validate(
      { title: "task", priority: "low" },
      { abortEarly: false },
    );
    expect(value.isCompleted).toBe(false);
  });

  it("11. a provided isCompleted value of true, remains true after validation", () => {
    const { value } = taskSchema.validate(
      { title: "task", isCompleted: true, priority: "low" },
      { abortEarly: false },
    );
    expect(value.isCompleted).toBeTruthy();
  });
});

describe("patchTask object validation tests", () => {
  it("12. does not require a title", () => {
    const { error } = patchTaskSchema.validate(
      { priority: "low" },
      { abortEarly: false },
    );
    expect(error).toBeFalsy();
  });

  it("13. if no value is provided for isCompleted this remains undefined after validation", () => {
    const { value } = patchTaskSchema.validate(
      { title: "task" },
      { abortEarly: false },
    );
    expect(value.isCompleted).toBeUndefined();
  });
});
