export const required = <T>() => ({
    validate: (value: T) => value !== null && value !== undefined && value !== '',
    message: 'Поле обязательно'
})

export const minLength = (length: number) => ({
    validate: (value: string) => value.length >= length,
    message: `Минимальная длина ${length}`
})

export const email = () => ({
    validate: (value: string) => /\S+@\S+\.\S+/.test(value),
    message: 'Некорректный email'
})
