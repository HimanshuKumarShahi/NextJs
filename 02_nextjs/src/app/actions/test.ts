"use server";

export async function testAction(name: string) {
  try {
    if (!name || name.trim().length < 3) {
      return {
        success: false,
        message: "Name must contain at least 3 characters.",
      };
    }

    console.log("Valid name:", name);

    return {
      success: true,
      message: `Welcome, ${name}!`,
    };
  } catch (error) {
    console.error("Action failed:", error);

    return {
      success: false,
      message: "Something went wrong.",
    };
  }
}
