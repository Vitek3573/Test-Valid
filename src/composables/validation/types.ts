export type ValidationRule<T, Form> = {
    validate: (value: T, form: Form) => boolean | Promise<boolean>
    message: string
}

export type ValidationSchema<Form> = {
    [Field in keyof Form]: ValidationRule<Form[Field], Form>[]
}

export type FieldState = {
    valid: boolean
    errors: string[]
    touched: boolean
}