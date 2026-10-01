export class ApiError extends Error {
    public readonly status: number

    constructor(
        message: string,
        status: number,
    ) {
        super(message)
        this.name = "ApiError"
        this.status = status
    }
}

export async function login(email: string, password: string): Promise<LoginResponse> {
    const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: email,
            password: password,
        })
    })

    if (!response.ok) {
        throw new ApiError("Login failed.", response.status)
    }

    return response.json()
}

export async function refresh(csrfToken: string): Promise<JwtRefreshResponse> {
    const response = await fetch("/api/auth/refresh", {
        method: "POST",
        credentials: "same-origin",
        headers: {
            "X-XSRF-TOKEN": csrfToken,
        },
    })

    if (!response.ok) {
        throw new ApiError("Refresh failed.", response.status)
    }

    return response.json()
}

export async function logout(): Promise<void> {
    const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
    })

    if (!response.ok) {
        throw new ApiError("Logout failed.", response.status)
    }
}

export async function csrf(): Promise<CsrfResponse> {
    const response = await fetch("/api/auth/csrf")

    if (!response.ok) {
        throw new ApiError("CSRF request failed.", response.status)
    }

    return response.json()
}

export async function me(jwtToken: string): Promise<UserData> {
    const response = await fetch("/api/auth/me", {
        headers: {
            Authorization: `Bearer ${jwtToken}`,
        }
    })

    if (!response.ok) {
        throw new ApiError("Fetching the current user failed.", response.status)
    }

    return response.json()
}

export type UserData = {
    email: string,
    profileName: string,
    userId: string,
    gameProfileUUID: string,
    creationDate?: string,
    status?: string,
    role?: string,
}

export type CsrfResponse = {
    csrfToken: string
}

export type JwtRefreshResponse = {
    jwtToken: string
}

export type LoginResponse = {
    email: string,
    profileName: string,
    jwtToken: string
}
