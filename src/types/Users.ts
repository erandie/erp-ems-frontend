export type User = {
    _id: string;
    name: string;
    email: string;
    role: string;
    password: string
}

export type UserFormData = {
    name: string;
    email: string;
    role: string;
    password: string
}