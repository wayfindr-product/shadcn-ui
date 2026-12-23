/** Departments used for the sign-in form and the adoption chart. */
export const departments = ["Leadership", "Sales", "Marketing", "Customer Success", "Operations", "Finance", "Engineering", "Product", "People"] as const
export type Department = (typeof departments)[number]
export const headcount = 50
