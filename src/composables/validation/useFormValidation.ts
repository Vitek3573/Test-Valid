import { reactive, computed } from 'vue'
import type { ValidationSchema, FieldState } from './types'

export function useFormValidation<Form extends Record<string, any>>(
    form: Form,
    schema: ValidationSchema<Form>
) {
    const fields = reactive<Record<keyof Form, FieldState>>({} as Record<
        keyof Form,
        FieldState
    >)

    for (const key in schema) {
        fields[key] = {
            valid: true,
            errors: [],
            touched: false
        }
    }

    const validateField = async (field: keyof Form) => {
        const rules = schema[field]
        const value = form[field]

        const errors: string[] = []

        for (const rule of rules) {
            const result = await rule.validate(value, form)
            if (!result) {
                errors.push(rule.message)
            }
        }

        fields[field].errors = errors
        fields[field].valid = errors.length === 0
        fields[field].touched = true

        return fields[field].valid
    }

    const validateForm = async () => {
        const results = await Promise.all(
            (Object.keys(schema) as (keyof Form)[]).map(validateField)
        )

        return results.every(Boolean)
    }

    const reset = () => {
        for (const key in fields) {
            fields[key].valid = true
            fields[key].errors = []
            fields[key].touched = false
        }
    }

    const isValid = computed(() =>
        Object.values(fields).every(field => field.valid)
    )

    return {
        fields,
        isValid,
        validateField,
        validateForm,
        reset
    }
}
